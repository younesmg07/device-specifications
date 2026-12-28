' =============================================================================
' Form1.vb
' تطبيق تعليمي لتجميع الحاسوب بلغة Visual Basic .NET بواجهة عربية مرنة (RTL).
' يوضح المفاهيم الأساسية: Const، Dim، المصفوفات أحادية البعد (1D Arrays)،
' حلقات For و While، شروط If / Else، جملة Select Case،
' إجراءات Sub، والدوال Function مع Return وأحداث Windows Forms.
' =============================================================================

Imports System.Drawing.Drawing2D

Public Class Form1

    ' --- الثوابت المحلية ---
    Private Const EMPTY_SLOT_TEXT As String = "(غير محدد)"
    Private Const CARD_RADIUS As Integer = 14

    ' --- مصفوفات أحادية البعد لتخزين التجميعة الحالية ---
    Private selectedIndexes(CATEGORY_COUNT - 1) As Integer
    Private selectedNames(CATEGORY_COUNT - 1) As String
    Private selectedPrices(CATEGORY_COUNT - 1) As Double
    Private selectedPowers(CATEGORY_COUNT - 1) As Integer
    Private selectedSpecs(CATEGORY_COUNT - 1) As String

    ' متغيرات لحفظ الفئة المعروضة وألوان بطاقة التوافق
    Private activePreviewCategory As Integer = CAT_CPU
    Private isInitializing As Boolean = True
    Private compatTopColor As Color = Color.FromArgb(217, 70, 239)
    Private compatBottomColor As Color = Color.FromArgb(147, 51, 234)

    Public Sub New()
        InitializeComponent()
        Me.DoubleBuffered = True
        ConfigureBuildGrid()
        LoadComponents()
        ClearSelections()
        isInitializing = False
    End Sub

    Private Sub ConfigureBuildGrid()
        dgvBuild.EnableHeadersVisualStyles = False
        dgvBuild.CellBorderStyle = DataGridViewCellBorderStyle.SingleHorizontal
        dgvBuild.GridColor = Color.FromArgb(52, 43, 94)
        dgvBuild.ColumnHeadersBorderStyle = DataGridViewHeaderBorderStyle.None
        dgvBuild.ColumnHeadersHeight = 42

        dgvBuild.ColumnHeadersDefaultCellStyle.BackColor = Color.FromArgb(39, 32, 76)
        dgvBuild.ColumnHeadersDefaultCellStyle.ForeColor = Color.FromArgb(45, 212, 191)
        dgvBuild.ColumnHeadersDefaultCellStyle.Font = New Font(UI_FONT_FAMILY, 10.5F, FontStyle.Bold)
        dgvBuild.ColumnHeadersDefaultCellStyle.Padding = New Padding(8, 0, 8, 0)

        dgvBuild.DefaultCellStyle.BackColor = Color.FromArgb(29, 24, 58)
        dgvBuild.DefaultCellStyle.ForeColor = Color.FromArgb(241, 245, 249)
        dgvBuild.DefaultCellStyle.Font = New Font(UI_FONT_FAMILY, 10.25F)
        dgvBuild.DefaultCellStyle.Padding = New Padding(8, 5, 8, 5)
        dgvBuild.DefaultCellStyle.SelectionBackColor = Color.FromArgb(91, 66, 214)
        dgvBuild.DefaultCellStyle.SelectionForeColor = Color.White
        dgvBuild.AlternatingRowsDefaultCellStyle.BackColor = Color.FromArgb(26, 21, 52)
        dgvBuild.RowTemplate.Height = 40

        dgvBuild.Columns.Clear()
        dgvBuild.Columns.Add("colCategory", "الفئة")
        dgvBuild.Columns.Add("colComponent", "القطعة المختارة")
        dgvBuild.Columns.Add("colDetails", "المواصفات")
        dgvBuild.Columns.Add("colPower", "الطاقة (واط)")
        dgvBuild.Columns.Add("colPrice", "السعر ($)")

        dgvBuild.Columns(0).FillWeight = 16
        dgvBuild.Columns(1).FillWeight = 29
        dgvBuild.Columns(2).FillWeight = 33
        dgvBuild.Columns(3).FillWeight = 11
        dgvBuild.Columns(4).FillWeight = 11
    End Sub

    ' =========================================================================
    ' إجراء مساعد بسيط لرسم البطاقات بحواف دائرية ناعمة وإطار رقيق
    ' =========================================================================
    Private Sub DrawRoundedCard(g As Graphics, target As Control, topColor As Color, bottomColor As Color, borderColor As Color, radius As Integer)
        If target.Width < 10 OrElse target.Height < 10 Then Return
        g.SmoothingMode = SmoothingMode.AntiAlias

        Dim rect As New Rectangle(0, 0, target.Width - 1, target.Height - 1)
        Dim d As Integer = radius * 2

        Using path As New GraphicsPath()
            path.AddArc(rect.X, rect.Y, d, d, 180, 90)
            path.AddArc(rect.Right - d, rect.Y, d, d, 270, 90)
            path.AddArc(rect.Right - d, rect.Bottom - d, d, d, 0, 90)
            path.AddArc(rect.X, rect.Bottom - d, d, d, 90, 90)
            path.CloseFigure()

            Using fillBrush As New LinearGradientBrush(rect, topColor, bottomColor, LinearGradientMode.Vertical)
                g.FillPath(fillBrush, path)
            End Using

            Using borderPen As New Pen(borderColor, 1.0F)
                g.DrawPath(borderPen, path)
            End Using
        End Using
    End Sub

    ' =========================================================================
    ' الإجراء الفرعي 1: LoadComponents()
    ' تعبئة القوائم المنسدلة الست من المصفوفات باستخدام حلقات For.
    ' =========================================================================
    Public Sub LoadComponents()
        Dim i As Integer

        cmbCpu.Items.Clear()
        cmbCpu.Items.Add(EMPTY_SLOT_TEXT)
        For i = 0 To CpuNames.Length - 1
            cmbCpu.Items.Add($"{CpuNames(i)} ({CURRENCY_SYMBOL}{CpuPrices(i):N0})")
        Next

        cmbGpu.Items.Clear()
        cmbGpu.Items.Add(EMPTY_SLOT_TEXT)
        For i = 0 To GpuNames.Length - 1
            cmbGpu.Items.Add($"{GpuNames(i)} ({CURRENCY_SYMBOL}{GpuPrices(i):N0})")
        Next

        cmbRam.Items.Clear()
        cmbRam.Items.Add(EMPTY_SLOT_TEXT)
        For i = 0 To RamNames.Length - 1
            cmbRam.Items.Add($"{RamNames(i)} ({CURRENCY_SYMBOL}{RamPrices(i):N0})")
        Next

        cmbMobo.Items.Clear()
        cmbMobo.Items.Add(EMPTY_SLOT_TEXT)
        For i = 0 To MoboNames.Length - 1
            cmbMobo.Items.Add($"{MoboNames(i)} ({CURRENCY_SYMBOL}{MoboPrices(i):N0})")
        Next

        cmbPsu.Items.Clear()
        cmbPsu.Items.Add(EMPTY_SLOT_TEXT)
        For i = 0 To PsuNames.Length - 1
            cmbPsu.Items.Add($"{PsuNames(i)} ({CURRENCY_SYMBOL}{PsuPrices(i):N0})")
        Next

        cmbCase.Items.Clear()
        cmbCase.Items.Add(EMPTY_SLOT_TEXT)
        For i = 0 To CaseNames.Length - 1
            cmbCase.Items.Add($"{CaseNames(i)} ({CURRENCY_SYMBOL}{CasePrices(i):N0})")
        Next
    End Sub

    ' =========================================================================
    ' الإجراء الفرعي 2: DisplayComponents()
    ' عرض المكونات المختارة في جدول DataGridView وقائمة الملخص ListBox.
    ' =========================================================================
    Public Sub DisplayComponents()
        dgvBuild.Rows.Clear()
        lstSummary.Items.Clear()
        lstSummary.Items.Add("=== ملخص التجميعة المختارة ===")

        Dim i As Integer
        For i = 0 To CATEGORY_COUNT - 1
            Dim powerText As String
            If i = CAT_PSU Then
                If selectedIndexes(i) >= 0 Then
                    powerText = $"{PsuWattages(selectedIndexes(i))} واط (قدرة)"
                Else
                    powerText = "0 واط"
                End If
            Else
                powerText = $"{selectedPowers(i)} واط"
            End If

            dgvBuild.Rows.Add(
                CategoryTitles(i),
                selectedNames(i),
                selectedSpecs(i),
                powerText,
                $"{CURRENCY_SYMBOL}{selectedPrices(i):N2}"
            )

            If selectedIndexes(i) >= 0 Then
                lstSummary.Items.Add($"[✓] {CategoryTitles(i)}: {selectedNames(i)} ({CURRENCY_SYMBOL}{selectedPrices(i):N0})")
            Else
                lstSummary.Items.Add($"[ ] {CategoryTitles(i)}: غير محدد")
            End If
        Next

        lstSummary.Items.Add("---------------------------------------")
        lstSummary.Items.Add($"الإجمالي: {CURRENCY_SYMBOL}{CalculateTotalPrice():N2} | الطاقة: {CalculateTotalPower()} واط")
        lstSummary.Items.Add($"التوافق: {CheckCompatibility()}")
    End Sub

    ' =========================================================================
    ' الإجراء الفرعي 3: AddSelections()
    ' قراءة اختيارات القوائم إلى المصفوفات وتحديث العرض والإحصائيات.
    ' =========================================================================
    Public Sub AddSelections()
        Dim chosen(CATEGORY_COUNT - 1) As Integer
        chosen(CAT_CPU) = cmbCpu.SelectedIndex - 1
        chosen(CAT_GPU) = cmbGpu.SelectedIndex - 1
        chosen(CAT_RAM) = cmbRam.SelectedIndex - 1
        chosen(CAT_MOBO) = cmbMobo.SelectedIndex - 1
        chosen(CAT_PSU) = cmbPsu.SelectedIndex - 1
        chosen(CAT_CASE) = cmbCase.SelectedIndex - 1

        Dim i As Integer
        For i = 0 To CATEGORY_COUNT - 1
            selectedIndexes(i) = chosen(i)

            If chosen(i) < 0 Then
                selectedNames(i) = EMPTY_SLOT_TEXT
                selectedPrices(i) = 0.0
                selectedPowers(i) = 0
                selectedSpecs(i) = "—"
            Else
                Select Case i
                    Case CAT_CPU
                        selectedNames(i) = CpuNames(chosen(i))
                        selectedPrices(i) = CpuPrices(chosen(i))
                        selectedPowers(i) = CpuPowers(chosen(i))
                        selectedSpecs(i) = CpuSpecs(chosen(i))
                    Case CAT_GPU
                        selectedNames(i) = GpuNames(chosen(i))
                        selectedPrices(i) = GpuPrices(chosen(i))
                        selectedPowers(i) = GpuPowers(chosen(i))
                        selectedSpecs(i) = GpuSpecs(chosen(i))
                    Case CAT_RAM
                        selectedNames(i) = RamNames(chosen(i))
                        selectedPrices(i) = RamPrices(chosen(i))
                        selectedPowers(i) = RamPowers(chosen(i))
                        selectedSpecs(i) = RamSpecs(chosen(i))
                    Case CAT_MOBO
                        selectedNames(i) = MoboNames(chosen(i))
                        selectedPrices(i) = MoboPrices(chosen(i))
                        selectedPowers(i) = MoboPowers(chosen(i))
                        selectedSpecs(i) = MoboSpecs(chosen(i))
                    Case CAT_PSU
                        selectedNames(i) = PsuNames(chosen(i))
                        selectedPrices(i) = PsuPrices(chosen(i))
                        selectedPowers(i) = 0
                        selectedSpecs(i) = PsuSpecs(chosen(i))
                    Case CAT_CASE
                        selectedNames(i) = CaseNames(chosen(i))
                        selectedPrices(i) = CasePrices(chosen(i))
                        selectedPowers(i) = CasePowers(chosen(i))
                        selectedSpecs(i) = CaseSpecs(chosen(i))
                End Select
            End If
        Next

        DisplayComponents()
        UpdateStatistics()
        picBuildVisual.Invalidate()
    End Sub

    ' =========================================================================
    ' الإجراء الفرعي 4: ClearSelections()
    ' إعادة تعيين جميع القوائم والمصفوفات والإحصائيات باستخدام حلقة For.
    ' =========================================================================
    Public Sub ClearSelections()
        isInitializing = True
        cmbCpu.SelectedIndex = 0
        cmbGpu.SelectedIndex = 0
        cmbRam.SelectedIndex = 0
        cmbMobo.SelectedIndex = 0
        cmbPsu.SelectedIndex = 0
        cmbCase.SelectedIndex = 0
        isInitializing = False

        Dim i As Integer
        For i = 0 To CATEGORY_COUNT - 1
            selectedIndexes(i) = -1
            selectedNames(i) = EMPTY_SLOT_TEXT
            selectedPrices(i) = 0.0
            selectedPowers(i) = 0
            selectedSpecs(i) = "—"
        Next

        lblComponentTitle.Text = "معلومات القطعة المختارة"
        lblComponentInfo.Text = "اختر أي قطعة من القوائم أعلاه لعرض مواصفاتها الكاملة."
        DisplayComponents()
        UpdateStatistics()
        picComponent.Invalidate()
        picBuildVisual.Invalidate()
    End Sub

    ' =========================================================================
    ' الإجراء الفرعي 5: UpdateStatistics()
    ' استخدام حلقتي For و While مع Select Case لتحديث البطاقات والإحصائيات.
    ' =========================================================================
    Public Sub UpdateStatistics()
        Dim totalPrice As Double = CalculateTotalPrice()
        Dim totalPower As Integer = CalculateTotalPower()
        Dim compatStatus As String = CheckCompatibility()

        ' استخدام حلقة While لحساب عدد القطع وإيجاد أعلى سعر وأعلى استهلاك طاقة
        Dim idx As Integer = 0
        Dim selectedCount As Integer = 0
        Dim highestPrice As Double = 0.0
        Dim highestPriceName As String = "لا يوجد"
        Dim highestPower As Integer = 0
        Dim highestPowerName As String = "لا يوجد"

        While idx < CATEGORY_COUNT
            If selectedIndexes(idx) >= 0 Then
                selectedCount += 1
                If selectedPrices(idx) > highestPrice Then
                    highestPrice = selectedPrices(idx)
                    highestPriceName = selectedNames(idx)
                End If
                If selectedPowers(idx) > highestPower Then
                    highestPower = selectedPowers(idx)
                    highestPowerName = selectedNames(idx)
                End If
            End If
            idx += 1
        End While

        Dim averagePrice As Double = 0.0
        If selectedCount > 0 Then
            averagePrice = totalPrice / selectedCount
        End If

        ' تصنيف فئة التجميعة باستخدام Select Case
        Dim buildTier As String
        Select Case totalPrice
            Case 0
                buildTier = "لم يتم التجميع بعد"
            Case Is <= BUDGET_TIER_LIMIT
                buildTier = "تجميعة اقتصادية"
            Case Is <= MIDRANGE_TIER_LIMIT
                buildTier = "تجميعة متوسطة"
            Case Else
                buildTier = "تجميعة فائقة الأداء"
        End Select

        ' تحديث الشارة العلوية وبطاقات الإحصائيات الأربع
        lblTierBadge.Text = $"الفئة: {buildTier}"
        lblTotalPrice.Text = $"{CURRENCY_SYMBOL}{totalPrice:N2}"
        lblCardTier.Text = $"الفئة: {buildTier}"

        lblTotalPower.Text = $"{totalPower} واط"
        lblCardRecPsu.Text = $"الموصى به: {totalPower + PSU_SAFETY_MARGIN_WATTS} واط+"

        lblCardCount.Text = $"{selectedCount} / {CATEGORY_COUNT}"
        lblCardAvgPrice.Text = $"المتوسط: {CURRENCY_SYMBOL}{averagePrice:N2}"

        ' تحديث لوحة الملخص وحالة التوافق
        lblCompatibility.Text = compatStatus
        lblRightPrice.Text = $"السعر الإجمالي: {CURRENCY_SYMBOL}{totalPrice:N2}"
        lblRightPower.Text = $"استهلاك الطاقة المتوقع: {totalPower} واط"
        lblRightTier.Text = $"فئة التجميعة: {buildTier}"

        If compatStatus.StartsWith("متوافق") Then
            lblCompatibility.ForeColor = Color.FromArgb(45, 212, 191)
            lblCardCompatStatus.Text = "متوافق"
            lblCardCompatSub.Text = "جميع القطع متوافقة"
            compatTopColor = Color.FromArgb(20, 184, 166)
            compatBottomColor = Color.FromArgb(13, 148, 136)
        ElseIf compatStatus.StartsWith("غير مكتمل") Then
            lblCompatibility.ForeColor = Color.FromArgb(251, 191, 36)
            lblCardCompatStatus.Text = "غير مكتمل"
            lblCardCompatSub.Text = "اختر القطع الأساسية"
            compatTopColor = Color.FromArgb(217, 70, 239)
            compatBottomColor = Color.FromArgb(147, 51, 234)
        ElseIf compatStatus.StartsWith("تحذير") Then
            lblCompatibility.ForeColor = Color.FromArgb(251, 191, 36)
            lblCardCompatStatus.Text = "تحذير طاقة"
            lblCardCompatSub.Text = "ارفع قدرة مزود الطاقة"
            compatTopColor = Color.FromArgb(245, 158, 11)
            compatBottomColor = Color.FromArgb(217, 119, 6)
        Else
            lblCompatibility.ForeColor = Color.FromArgb(251, 113, 133)
            lblCardCompatStatus.Text = "خطأ في التوافق"
            lblCardCompatSub.Text = "راجع لوحة التوافق"
            compatTopColor = Color.FromArgb(244, 63, 94)
            compatBottomColor = Color.FromArgb(190, 18, 60)
        End If

        pnlCardCompat.Invalidate()

        lblStats.Text =
            $"أغلى قطعة: {highestPriceName} ({CURRENCY_SYMBOL}{highestPrice:N2})   |   أعلى استهلاك طاقة: {highestPowerName} ({highestPower} واط)"
    End Sub

    ' =========================================================================
    ' الدالة 1: CalculateTotalPrice()
    ' =========================================================================
    Public Function CalculateTotalPrice() As Double
        Dim total As Double = 0.0
        Dim i As Integer
        For i = 0 To CATEGORY_COUNT - 1
            total += selectedPrices(i)
        Next
        Return total
    End Function

    ' =========================================================================
    ' الدالة 2: CalculateTotalPower()
    ' =========================================================================
    Public Function CalculateTotalPower() As Integer
        Dim totalWatts As Integer = 0
        Dim i As Integer
        For i = 0 To CATEGORY_COUNT - 1
            totalWatts += selectedPowers(i)
        Next
        Return totalWatts
    End Function

    ' =========================================================================
    ' الدالة 3: CheckCompatibility()
    ' التحقق من التوافق باستخدام شروط If / Else.
    ' =========================================================================
    Public Function CheckCompatibility() As String
        Dim cpuIdx As Integer = selectedIndexes(CAT_CPU)
        Dim gpuIdx As Integer = selectedIndexes(CAT_GPU)
        Dim ramIdx As Integer = selectedIndexes(CAT_RAM)
        Dim moboIdx As Integer = selectedIndexes(CAT_MOBO)
        Dim psuIdx As Integer = selectedIndexes(CAT_PSU)
        Dim caseIdx As Integer = selectedIndexes(CAT_CASE)

        If cpuIdx < 0 OrElse moboIdx < 0 OrElse ramIdx < 0 OrElse psuIdx < 0 Then
            Return "غير مكتمل — اختر المعالج واللوحة الأم والذاكرة ومزود الطاقة على الأقل."
        End If

        If CpuSockets(cpuIdx) <> MoboSockets(moboIdx) Then
            Return $"خطأ في التوافق — مقبس المعالج ({CpuSockets(cpuIdx)}) لا يطابق مقبس اللوحة الأم ({MoboSockets(moboIdx)})."
        End If

        If RamTypes(ramIdx) <> MoboRamTypes(moboIdx) Then
            Return $"خطأ في التوافق — نوع الذاكرة ({RamTypes(ramIdx)}) لا يطابق اللوحة الأم ({MoboRamTypes(moboIdx)})."
        End If

        If gpuIdx >= 0 AndAlso caseIdx >= 0 Then
            If GpuLengthsMm(gpuIdx) > CaseMaxGpuMm(caseIdx) Then
                Return $"خطأ في التوافق — طول كرت الشاشة ({GpuLengthsMm(gpuIdx)} مم) يتجاوز سعة الصندوق ({CaseMaxGpuMm(caseIdx)} مم)."
            End If
        End If

        Dim requiredWatts As Integer = CalculateTotalPower() + PSU_SAFETY_MARGIN_WATTS
        If PsuWattages(psuIdx) < requiredWatts Then
            Return $"تحذير الطاقة — قدرة مزود الطاقة ({PsuWattages(psuIdx)} واط) أقل من الموصى به ({requiredWatts} واط)."
        End If

        Return "متوافق — جميع القطع المختارة متوافقة وتعمل معاً!"
    End Function

    ' =========================================================================
    ' الدالة 4: GetComponentDetails()
    ' استخدام Select Case لإرجاع تفاصيل أي قطعة من المصفوفات.
    ' =========================================================================
    Public Function GetComponentDetails(categoryIndex As Integer, itemIndex As Integer) As String
        If itemIndex < 0 Then
            Return "لم يتم اختيار قطعة في هذه الفئة."
        End If

        Select Case categoryIndex
            Case CAT_CPU
                Return $"{CpuNames(itemIndex)}{Environment.NewLine}السعر: {CURRENCY_SYMBOL}{CpuPrices(itemIndex):N2} | الطاقة: {CpuPowers(itemIndex)} واط{Environment.NewLine}{CpuSpecs(itemIndex)}"
            Case CAT_GPU
                Return $"{GpuNames(itemIndex)}{Environment.NewLine}السعر: {CURRENCY_SYMBOL}{GpuPrices(itemIndex):N2} | الطاقة: {GpuPowers(itemIndex)} واط{Environment.NewLine}{GpuSpecs(itemIndex)}"
            Case CAT_RAM
                Return $"{RamNames(itemIndex)}{Environment.NewLine}السعر: {CURRENCY_SYMBOL}{RamPrices(itemIndex):N2} | الطاقة: {RamPowers(itemIndex)} واط{Environment.NewLine}{RamSpecs(itemIndex)}"
            Case CAT_MOBO
                Return $"{MoboNames(itemIndex)}{Environment.NewLine}السعر: {CURRENCY_SYMBOL}{MoboPrices(itemIndex):N2} | الطاقة: {MoboPowers(itemIndex)} واط{Environment.NewLine}{MoboSpecs(itemIndex)}"
            Case CAT_PSU
                Return $"{PsuNames(itemIndex)}{Environment.NewLine}السعر: {CURRENCY_SYMBOL}{PsuPrices(itemIndex):N2} | القدرة: {PsuWattages(itemIndex)} واط{Environment.NewLine}{PsuSpecs(itemIndex)}"
            Case CAT_CASE
                Return $"{CaseNames(itemIndex)}{Environment.NewLine}السعر: {CURRENCY_SYMBOL}{CasePrices(itemIndex):N2} | المراوح: {CasePowers(itemIndex)} واط{Environment.NewLine}{CaseSpecs(itemIndex)}"
            Case Else
                Return "فئة غير معروفة."
        End Select
    End Function

    ' =========================================================================
    ' إجراء مساعد للمعاينة الفورية عند تغيير الاختيار
    ' =========================================================================
    Private Sub ShowLivePreview(categoryIndex As Integer, combo As ComboBox)
        If isInitializing Then Return
        activePreviewCategory = categoryIndex
        Dim itemIdx As Integer = combo.SelectedIndex - 1
        lblComponentTitle.Text = $"تفاصيل: {CategoryTitles(categoryIndex)}"
        lblComponentInfo.Text = GetComponentDetails(categoryIndex, itemIdx)
        picComponent.Invalidate()
    End Sub

    ' --- أحداث القوائم المنسدلة ---
    Private Sub cmbCpu_SelectedIndexChanged(sender As Object, e As EventArgs) Handles cmbCpu.SelectedIndexChanged
        ShowLivePreview(CAT_CPU, cmbCpu)
    End Sub

    Private Sub cmbGpu_SelectedIndexChanged(sender As Object, e As EventArgs) Handles cmbGpu.SelectedIndexChanged
        ShowLivePreview(CAT_GPU, cmbGpu)
    End Sub

    Private Sub cmbRam_SelectedIndexChanged(sender As Object, e As EventArgs) Handles cmbRam.SelectedIndexChanged
        ShowLivePreview(CAT_RAM, cmbRam)
    End Sub

    Private Sub cmbMobo_SelectedIndexChanged(sender As Object, e As EventArgs) Handles cmbMobo.SelectedIndexChanged
        ShowLivePreview(CAT_MOBO, cmbMobo)
    End Sub

    Private Sub cmbPsu_SelectedIndexChanged(sender As Object, e As EventArgs) Handles cmbPsu.SelectedIndexChanged
        ShowLivePreview(CAT_PSU, cmbPsu)
    End Sub

    Private Sub cmbCase_SelectedIndexChanged(sender As Object, e As EventArgs) Handles cmbCase.SelectedIndexChanged
        ShowLivePreview(CAT_CASE, cmbCase)
    End Sub

    ' --- أحداث الأزرار ---
    Private Sub btnAddBuild_Click(sender As Object, e As EventArgs) Handles btnAddBuild.Click
        AddSelections()
    End Sub

    Private Sub btnCheckCompat_Click(sender As Object, e As EventArgs) Handles btnCheckCompat.Click
        AddSelections()
        Dim result As String = CheckCompatibility()
        MessageBox.Show(result, $"{APP_TITLE} - فحص التوافق", MessageBoxButtons.OK, MessageBoxIcon.Information, MessageBoxDefaultButton.Button1, MessageBoxOptions.RtlReading Or MessageBoxOptions.RightAlign)
    End Sub

    Private Sub btnShowSummary_Click(sender As Object, e As EventArgs) Handles btnShowSummary.Click
        AddSelections()
    End Sub

    Private Sub btnShowCatalog_Click(sender As Object, e As EventArgs) Handles btnShowCatalog.Click
        lstSummary.Items.Clear()
        lstSummary.Items.Add("=== كتالوج جميع القطع المتوفرة ===")

        Dim i As Integer
        For i = 0 To CpuNames.Length - 1
            lstSummary.Items.Add($"[معالج] {CpuNames(i)} - {CURRENCY_SYMBOL}{CpuPrices(i):N0}")
        Next
        For i = 0 To GpuNames.Length - 1
            lstSummary.Items.Add($"[كرت]   {GpuNames(i)} - {CURRENCY_SYMBOL}{GpuPrices(i):N0}")
        Next
        For i = 0 To RamNames.Length - 1
            lstSummary.Items.Add($"[ذاكرة] {RamNames(i)} - {CURRENCY_SYMBOL}{RamPrices(i):N0}")
        Next
        For i = 0 To MoboNames.Length - 1
            lstSummary.Items.Add($"[لوحة]  {MoboNames(i)} - {CURRENCY_SYMBOL}{MoboPrices(i):N0}")
        Next
        For i = 0 To PsuNames.Length - 1
            lstSummary.Items.Add($"[طاقة]  {PsuNames(i)} - {CURRENCY_SYMBOL}{PsuPrices(i):N0}")
        Next
        For i = 0 To CaseNames.Length - 1
            lstSummary.Items.Add($"[صندوق] {CaseNames(i)} - {CURRENCY_SYMBOL}{CasePrices(i):N0}")
        Next
    End Sub

    Private Sub btnClear_Click(sender As Object, e As EventArgs) Handles btnClear.Click
        ClearSelections()
    End Sub

    ' --- أحداث رسم البطاقات الناعمة (Rounded Cards Paint Events) ---
    Private Sub pnlCardPrice_Paint(sender As Object, e As PaintEventArgs) Handles pnlCardPrice.Paint
        DrawRoundedCard(e.Graphics, pnlCardPrice, Color.FromArgb(109, 74, 255), Color.FromArgb(83, 53, 217), Color.FromArgb(147, 118, 255), CARD_RADIUS)
    End Sub

    Private Sub pnlCardPower_Paint(sender As Object, e As PaintEventArgs) Handles pnlCardPower.Paint
        DrawRoundedCard(e.Graphics, pnlCardPower, Color.FromArgb(14, 165, 233), Color.FromArgb(13, 148, 136), Color.FromArgb(56, 189, 248), CARD_RADIUS)
    End Sub

    Private Sub pnlCardCount_Paint(sender As Object, e As PaintEventArgs) Handles pnlCardCount.Paint
        DrawRoundedCard(e.Graphics, pnlCardCount, Color.FromArgb(147, 51, 234), Color.FromArgb(109, 40, 217), Color.FromArgb(192, 132, 252), CARD_RADIUS)
    End Sub

    Private Sub pnlCardCompat_Paint(sender As Object, e As PaintEventArgs) Handles pnlCardCompat.Paint
        DrawRoundedCard(e.Graphics, pnlCardCompat, compatTopColor, compatBottomColor, Color.FromArgb(226, 232, 240), CARD_RADIUS)
    End Sub

    Private Sub pnlElevatedCard_Paint(sender As Object, e As PaintEventArgs) Handles pnlGridCard.Paint, pnlChartCard.Paint, pnlListCard.Paint, pnlCompatBox.Paint, pnlRightTotals.Paint
        Dim pnl As Control = DirectCast(sender, Control)
        DrawRoundedCard(e.Graphics, pnl, Color.FromArgb(29, 24, 58), Color.FromArgb(25, 20, 50), Color.FromArgb(58, 49, 108), CARD_RADIUS)
    End Sub

    Private Sub pnlComponentInfo_Paint(sender As Object, e As PaintEventArgs) Handles pnlComponentInfo.Paint
        DrawRoundedCard(e.Graphics, pnlComponentInfo, Color.FromArgb(98, 70, 224), Color.FromArgb(72, 48, 178), Color.FromArgb(139, 92, 246), CARD_RADIUS)
    End Sub

    Private Sub Form1_Resize(sender As Object, e As EventArgs) Handles Me.Resize
        If isInitializing Then Return
        pnlCardPrice.Invalidate()
        pnlCardPower.Invalidate()
        pnlCardCount.Invalidate()
        pnlCardCompat.Invalidate()
        pnlGridCard.Invalidate()
        pnlChartCard.Invalidate()
        pnlListCard.Invalidate()
        pnlCompatBox.Invalidate()
        pnlRightTotals.Invalidate()
        pnlComponentInfo.Invalidate()
        picBuildVisual.Invalidate()
    End Sub

    ' --- الرسم المخصص GDI+ مع دعم النصوص العربية (RTL) ---
    Private Sub picComponent_Paint(sender As Object, e As PaintEventArgs) Handles picComponent.Paint
        Dim g As Graphics = e.Graphics
        g.SmoothingMode = SmoothingMode.AntiAlias
        g.Clear(Color.FromArgb(88, 62, 206))

        Dim rect As New Rectangle(2, 2, picComponent.Width - 5, picComponent.Height - 5)
        Using path As New GraphicsPath(),
              fillChip As New SolidBrush(Color.FromArgb(36, 28, 78)),
              penBorder As New Pen(Color.FromArgb(45, 212, 191), 1.5F),
              textBrush As New SolidBrush(Color.White),
              fnt As New Font(UI_FONT_FAMILY, 9.75F, FontStyle.Bold),
              sf As New StringFormat(StringFormatFlags.DirectionRightToLeft)

            Dim d As Integer = 16
            path.AddArc(rect.X, rect.Y, d, d, 180, 90)
            path.AddArc(rect.Right - d, rect.Y, d, d, 270, 90)
            path.AddArc(rect.Right - d, rect.Bottom - d, d, d, 0, 90)
            path.AddArc(rect.X, rect.Bottom - d, d, d, 90, 90)
            path.CloseFigure()

            g.FillPath(fillChip, path)
            g.DrawPath(penBorder, path)

            sf.Alignment = StringAlignment.Center
            sf.LineAlignment = StringAlignment.Center
            g.DrawString(CategoryTitles(activePreviewCategory), fnt, textBrush, rect, sf)
        End Using
    End Sub

    Private Sub picBuildVisual_Paint(sender As Object, e As PaintEventArgs) Handles picBuildVisual.Paint
        Dim g As Graphics = e.Graphics
        g.SmoothingMode = SmoothingMode.AntiAlias
        g.Clear(Color.FromArgb(29, 24, 58))

        Using titleFont As New Font(UI_FONT_FAMILY, 11.0F, FontStyle.Bold),
              lblFont As New Font(UI_FONT_FAMILY, 9.25F, FontStyle.Bold),
              titleBrush As New SolidBrush(Color.White),
              mutedBrush As New SolidBrush(Color.FromArgb(196, 190, 224)),
              trackBrush As New SolidBrush(Color.FromArgb(40, 34, 78)),
              purpleBrush As New SolidBrush(Color.FromArgb(139, 92, 246)),
              tealBrush As New SolidBrush(Color.FromArgb(20, 184, 166)),
              sfRtl As New StringFormat(StringFormatFlags.DirectionRightToLeft),
              sfCenter As New StringFormat(StringFormatFlags.DirectionRightToLeft)

            sfRtl.Alignment = StringAlignment.Near
            sfCenter.Alignment = StringAlignment.Center

            g.DrawString("توزيع أسعار القطع المختارة ($)", titleFont, titleBrush, New RectangleF(8, 2, picBuildVisual.Width - 16, 26), sfRtl)

            Dim maxPrice As Double = 100.0
            Dim i As Integer
            For i = 0 To CATEGORY_COUNT - 1
                If selectedPrices(i) > maxPrice Then maxPrice = selectedPrices(i)
            Next

            Dim marginX As Integer = 10
            Dim usableW As Integer = Math.Max(180, picBuildVisual.Width - (marginX * 2))
            Dim colW As Integer = usableW \ CATEGORY_COUNT
            Dim maxBarH As Integer = Math.Max(20, picBuildVisual.Height - 66)

            ' رسم الأعمدة من اليمين إلى اليسار لدعم القراءة العربية
            For i = 0 To CATEGORY_COUNT - 1
                Dim rtlSlot As Integer = (CATEGORY_COUNT - 1) - i
                Dim slotX As Integer = marginX + rtlSlot * colW
                Dim barW As Integer = Math.Max(26, Math.Min(52, colW - 22))
                Dim barX As Integer = slotX + (colW - barW) \ 2

                Dim trackRect As New Rectangle(barX, 34, barW, maxBarH)
                g.FillRectangle(trackBrush, trackRect)

                Dim fillH As Integer = CInt((selectedPrices(i) / maxPrice) * maxBarH)
                If fillH > 0 Then
                    Dim barRect As New Rectangle(barX, 34 + (maxBarH - fillH), barW, fillH)
                    If i Mod 2 = 0 Then
                        g.FillRectangle(purpleBrush, barRect)
                    Else
                        g.FillRectangle(tealBrush, barRect)
                    End If
                End If

                Dim lblRect As New RectangleF(slotX, 38 + maxBarH, colW, 24)
                g.DrawString(CategoryTitles(i), lblFont, mutedBrush, lblRect, sfCenter)
            Next
        End Using
    End Sub

End Class
