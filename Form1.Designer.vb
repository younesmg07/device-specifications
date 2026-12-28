<Global.Microsoft.VisualBasic.CompilerServices.DesignerGenerated()>
Partial Class Form1
    Inherits System.Windows.Forms.Form

    'Form overrides dispose to clean up the component list.
    <System.Diagnostics.DebuggerNonUserCode()>
    Protected Overrides Sub Dispose(disposing As Boolean)
        Try
            If disposing AndAlso components IsNot Nothing Then
                components.Dispose()
            End If
        Finally
            MyBase.Dispose(disposing)
        End Try
    End Sub

    'Required by the Windows Form Designer
    Private components As System.ComponentModel.IContainer

    '--- عناصر القائمة الجانبية لاختيار القطع ---
    Friend WithEvents pnlSidebar As Panel
    Friend WithEvents tlpSidebar As TableLayoutPanel
    Friend WithEvents pnlBrandBlock As Panel
    Friend WithEvents lblTitle As Label
    Friend WithEvents lblSubtitle As Label
    Friend WithEvents lblSelectHeader As Label
    Friend WithEvents lblCpu As Label
    Friend WithEvents cmbCpu As ComboBox
    Friend WithEvents lblGpu As Label
    Friend WithEvents cmbGpu As ComboBox
    Friend WithEvents lblRam As Label
    Friend WithEvents cmbRam As ComboBox
    Friend WithEvents lblMobo As Label
    Friend WithEvents cmbMobo As ComboBox
    Friend WithEvents lblPsu As Label
    Friend WithEvents cmbPsu As ComboBox
    Friend WithEvents lblCase As Label
    Friend WithEvents cmbCase As ComboBox
    Friend WithEvents btnAddBuild As Button
    Friend WithEvents pnlComponentInfo As Panel
    Friend WithEvents tlpCompInfo As TableLayoutPanel
    Friend WithEvents picComponent As PictureBox
    Friend WithEvents lblComponentTitle As Label
    Friend WithEvents lblComponentInfo As Label

    '--- عناصر لوحة الملخص والتوافق ---
    Friend WithEvents pnlRightSummary As Panel
    Friend WithEvents tlpRightSummary As TableLayoutPanel
    Friend WithEvents pnlRightHeader As Panel
    Friend WithEvents lblRightTitle As Label
    Friend WithEvents lblRightSubtitle As Label
    Friend WithEvents pnlListCard As Panel
    Friend WithEvents lstSummary As ListBox
    Friend WithEvents pnlCompatBox As Panel
    Friend WithEvents lblCompatBoxHeader As Label
    Friend WithEvents lblCompatibility As Label
    Friend WithEvents pnlRightTotals As Panel
    Friend WithEvents lblRightPrice As Label
    Friend WithEvents lblRightPower As Label
    Friend WithEvents lblRightTier As Label
    Friend WithEvents tlpQuickActions As TableLayoutPanel
    Friend WithEvents btnCheckCompat As Button
    Friend WithEvents btnShowSummary As Button
    Friend WithEvents btnShowCatalog As Button
    Friend WithEvents btnClear As Button

    '--- عناصر مساحة العمل الرئيسية ---
    Friend WithEvents pnlCenter As Panel
    Friend WithEvents tlpCenter As TableLayoutPanel
    Friend WithEvents tlpHeader As TableLayoutPanel
    Friend WithEvents lblDashboardTitle As Label
    Friend WithEvents lblTierBadge As Label
    Friend WithEvents pnlKpiRow As TableLayoutPanel
    Friend WithEvents pnlCardPrice As Panel
    Friend WithEvents lblCardPriceTitle As Label
    Friend WithEvents lblTotalPrice As Label
    Friend WithEvents lblCardTier As Label
    Friend WithEvents pnlCardPower As Panel
    Friend WithEvents lblCardPowerTitle As Label
    Friend WithEvents lblTotalPower As Label
    Friend WithEvents lblCardRecPsu As Label
    Friend WithEvents pnlCardCount As Panel
    Friend WithEvents lblCardCountTitle As Label
    Friend WithEvents lblCardCount As Label
    Friend WithEvents lblCardAvgPrice As Label
    Friend WithEvents pnlCardCompat As Panel
    Friend WithEvents lblCardCompatTitle As Label
    Friend WithEvents lblCardCompatStatus As Label
    Friend WithEvents lblCardCompatSub As Label
    Friend WithEvents pnlGridCard As Panel
    Friend WithEvents lblBuildGridTitle As Label
    Friend WithEvents dgvBuild As DataGridView
    Friend WithEvents pnlChartCard As Panel
    Friend WithEvents picBuildVisual As PictureBox
    Friend WithEvents lblStats As Label

    'NOTE: The following procedure is required by the Windows Form Designer
    'It can be modified using the Windows Form Designer.
    'Do not modify it using the code editor.
    <System.Diagnostics.DebuggerStepThrough()>
    Private Sub InitializeComponent()
        pnlSidebar = New Panel()
        tlpSidebar = New TableLayoutPanel()
        pnlBrandBlock = New Panel()
        lblSelectHeader = New Label()
        lblSubtitle = New Label()
        lblTitle = New Label()
        lblCpu = New Label()
        cmbCpu = New ComboBox()
        lblGpu = New Label()
        cmbGpu = New ComboBox()
        lblRam = New Label()
        cmbRam = New ComboBox()
        lblMobo = New Label()
        cmbMobo = New ComboBox()
        lblPsu = New Label()
        cmbPsu = New ComboBox()
        lblCase = New Label()
        cmbCase = New ComboBox()
        btnAddBuild = New Button()
        pnlComponentInfo = New Panel()
        tlpCompInfo = New TableLayoutPanel()
        lblComponentTitle = New Label()
        picComponent = New PictureBox()
        lblComponentInfo = New Label()
        pnlRightSummary = New Panel()
        tlpRightSummary = New TableLayoutPanel()
        pnlRightHeader = New Panel()
        lblRightSubtitle = New Label()
        lblRightTitle = New Label()
        pnlListCard = New Panel()
        lstSummary = New ListBox()
        pnlCompatBox = New Panel()
        lblCompatibility = New Label()
        lblCompatBoxHeader = New Label()
        pnlRightTotals = New Panel()
        lblRightTier = New Label()
        lblRightPower = New Label()
        lblRightPrice = New Label()
        tlpQuickActions = New TableLayoutPanel()
        btnCheckCompat = New Button()
        btnShowSummary = New Button()
        btnShowCatalog = New Button()
        btnClear = New Button()
        pnlCenter = New Panel()
        tlpCenter = New TableLayoutPanel()
        tlpHeader = New TableLayoutPanel()
        lblDashboardTitle = New Label()
        lblTierBadge = New Label()
        pnlKpiRow = New TableLayoutPanel()
        pnlCardPrice = New Panel()
        lblCardTier = New Label()
        lblTotalPrice = New Label()
        lblCardPriceTitle = New Label()
        pnlCardPower = New Panel()
        lblCardRecPsu = New Label()
        lblTotalPower = New Label()
        lblCardPowerTitle = New Label()
        pnlCardCount = New Panel()
        lblCardAvgPrice = New Label()
        lblCardCount = New Label()
        lblCardCountTitle = New Label()
        pnlCardCompat = New Panel()
        lblCardCompatSub = New Label()
        lblCardCompatStatus = New Label()
        lblCardCompatTitle = New Label()
        pnlGridCard = New Panel()
        dgvBuild = New DataGridView()
        lblBuildGridTitle = New Label()
        pnlChartCard = New Panel()
        picBuildVisual = New PictureBox()
        lblStats = New Label()
        pnlSidebar.SuspendLayout()
        tlpSidebar.SuspendLayout()
        pnlBrandBlock.SuspendLayout()
        pnlComponentInfo.SuspendLayout()
        tlpCompInfo.SuspendLayout()
        CType(picComponent, ComponentModel.ISupportInitialize).BeginInit()
        pnlRightSummary.SuspendLayout()
        tlpRightSummary.SuspendLayout()
        pnlRightHeader.SuspendLayout()
        pnlListCard.SuspendLayout()
        pnlCompatBox.SuspendLayout()
        pnlRightTotals.SuspendLayout()
        tlpQuickActions.SuspendLayout()
        pnlCenter.SuspendLayout()
        tlpCenter.SuspendLayout()
        tlpHeader.SuspendLayout()
        pnlKpiRow.SuspendLayout()
        pnlCardPrice.SuspendLayout()
        pnlCardPower.SuspendLayout()
        pnlCardCount.SuspendLayout()
        pnlCardCompat.SuspendLayout()
        pnlGridCard.SuspendLayout()
        CType(dgvBuild, ComponentModel.ISupportInitialize).BeginInit()
        pnlChartCard.SuspendLayout()
        CType(picBuildVisual, ComponentModel.ISupportInitialize).BeginInit()
        SuspendLayout()
        ' 
        ' pnlSidebar
        ' 
        pnlSidebar.BackColor = Color.FromArgb(CByte(22), CByte(18), CByte(46))
        pnlSidebar.Controls.Add(tlpSidebar)
        pnlSidebar.Dock = DockStyle.Left
        pnlSidebar.Location = New Point(0, 0)
        pnlSidebar.Name = "pnlSidebar"
        pnlSidebar.Padding = New Padding(16, 14, 16, 16)
        pnlSidebar.Size = New Size(342, 780)
        pnlSidebar.TabIndex = 2
        ' 
        ' tlpSidebar
        ' 
        tlpSidebar.ColumnCount = 1
        tlpSidebar.ColumnStyles.Add(New ColumnStyle(SizeType.Percent, 100F))
        tlpSidebar.Controls.Add(pnlBrandBlock, 0, 0)
        tlpSidebar.Controls.Add(lblCpu, 0, 1)
        tlpSidebar.Controls.Add(cmbCpu, 0, 2)
        tlpSidebar.Controls.Add(lblGpu, 0, 3)
        tlpSidebar.Controls.Add(cmbGpu, 0, 4)
        tlpSidebar.Controls.Add(lblRam, 0, 5)
        tlpSidebar.Controls.Add(cmbRam, 0, 6)
        tlpSidebar.Controls.Add(lblMobo, 0, 7)
        tlpSidebar.Controls.Add(cmbMobo, 0, 8)
        tlpSidebar.Controls.Add(lblPsu, 0, 9)
        tlpSidebar.Controls.Add(cmbPsu, 0, 10)
        tlpSidebar.Controls.Add(lblCase, 0, 11)
        tlpSidebar.Controls.Add(cmbCase, 0, 12)
        tlpSidebar.Controls.Add(btnAddBuild, 0, 13)
        tlpSidebar.Controls.Add(pnlComponentInfo, 0, 14)
        tlpSidebar.Dock = DockStyle.Fill
        tlpSidebar.Location = New Point(16, 14)
        tlpSidebar.Name = "tlpSidebar"
        tlpSidebar.RowCount = 15
        tlpSidebar.RowStyles.Add(New RowStyle(SizeType.Absolute, 96F))
        tlpSidebar.RowStyles.Add(New RowStyle(SizeType.Absolute, 25F))
        tlpSidebar.RowStyles.Add(New RowStyle(SizeType.Absolute, 36F))
        tlpSidebar.RowStyles.Add(New RowStyle(SizeType.Absolute, 25F))
        tlpSidebar.RowStyles.Add(New RowStyle(SizeType.Absolute, 36F))
        tlpSidebar.RowStyles.Add(New RowStyle(SizeType.Absolute, 25F))
        tlpSidebar.RowStyles.Add(New RowStyle(SizeType.Absolute, 36F))
        tlpSidebar.RowStyles.Add(New RowStyle(SizeType.Absolute, 25F))
        tlpSidebar.RowStyles.Add(New RowStyle(SizeType.Absolute, 36F))
        tlpSidebar.RowStyles.Add(New RowStyle(SizeType.Absolute, 25F))
        tlpSidebar.RowStyles.Add(New RowStyle(SizeType.Absolute, 36F))
        tlpSidebar.RowStyles.Add(New RowStyle(SizeType.Absolute, 25F))
        tlpSidebar.RowStyles.Add(New RowStyle(SizeType.Absolute, 38F))
        tlpSidebar.RowStyles.Add(New RowStyle(SizeType.Absolute, 56F))
        tlpSidebar.RowStyles.Add(New RowStyle(SizeType.Percent, 100F))
        tlpSidebar.Size = New Size(310, 750)
        tlpSidebar.TabIndex = 0
        ' 
        ' pnlBrandBlock
        ' 
        pnlBrandBlock.BackColor = Color.FromArgb(CByte(22), CByte(18), CByte(46))
        pnlBrandBlock.Controls.Add(lblSelectHeader)
        pnlBrandBlock.Controls.Add(lblSubtitle)
        pnlBrandBlock.Controls.Add(lblTitle)
        pnlBrandBlock.Dock = DockStyle.Fill
        pnlBrandBlock.Location = New Point(3, 3)
        pnlBrandBlock.Name = "pnlBrandBlock"
        pnlBrandBlock.Size = New Size(304, 90)
        pnlBrandBlock.TabIndex = 0
        ' 
        ' lblSelectHeader
        ' 
        lblSelectHeader.Dock = DockStyle.Bottom
        lblSelectHeader.Font = New Font("Segoe UI Semibold", 11.5F, FontStyle.Bold)
        lblSelectHeader.ForeColor = Color.FromArgb(CByte(45), CByte(212), CByte(191))
        lblSelectHeader.Location = New Point(0, 60)
        lblSelectHeader.Name = "lblSelectHeader"
        lblSelectHeader.Size = New Size(304, 30)
        lblSelectHeader.TabIndex = 0
        lblSelectHeader.Text = "اختيار مكونات الحاسوب"
        lblSelectHeader.TextAlign = ContentAlignment.MiddleRight
        ' 
        ' lblSubtitle
        ' 
        lblSubtitle.Dock = DockStyle.Top
        lblSubtitle.Font = New Font("Segoe UI", 9.75F)
        lblSubtitle.ForeColor = Color.FromArgb(CByte(176), CByte(170), CByte(214))
        lblSubtitle.Location = New Point(0, 36)
        lblSubtitle.Name = "lblSubtitle"
        lblSubtitle.Size = New Size(304, 24)
        lblSubtitle.TabIndex = 1
        lblSubtitle.Text = "مُجمّع الحاسوب التعليمي بلغة VB.NET"
        lblSubtitle.TextAlign = ContentAlignment.MiddleRight
        ' 
        ' lblTitle
        ' 
        lblTitle.Dock = DockStyle.Top
        lblTitle.Font = New Font("Segoe UI", 16.5F, FontStyle.Bold)
        lblTitle.ForeColor = Color.White
        lblTitle.Location = New Point(0, 0)
        lblTitle.Name = "lblTitle"
        lblTitle.Size = New Size(304, 36)
        lblTitle.TabIndex = 2
        lblTitle.Text = "منصة NEXUS"
        lblTitle.TextAlign = ContentAlignment.MiddleRight
        ' 
        ' lblCpu
        ' 
        lblCpu.Dock = DockStyle.Fill
        lblCpu.Font = New Font("Segoe UI Semibold", 10F, FontStyle.Bold)
        lblCpu.ForeColor = Color.FromArgb(CByte(226), CByte(232), CByte(240))
        lblCpu.Location = New Point(3, 96)
        lblCpu.Name = "lblCpu"
        lblCpu.Size = New Size(304, 25)
        lblCpu.TabIndex = 1
        lblCpu.Text = "المعالج (CPU)"
        lblCpu.TextAlign = ContentAlignment.BottomRight
        ' 
        ' cmbCpu
        ' 
        cmbCpu.BackColor = Color.FromArgb(CByte(36), CByte(30), CByte(72))
        cmbCpu.Dock = DockStyle.Top
        cmbCpu.DropDownStyle = ComboBoxStyle.DropDownList
        cmbCpu.FlatStyle = FlatStyle.Flat
        cmbCpu.Font = New Font("Segoe UI", 10.25F)
        cmbCpu.ForeColor = Color.White
        cmbCpu.Location = New Point(0, 123)
        cmbCpu.Margin = New Padding(0, 2, 0, 4)
        cmbCpu.Name = "cmbCpu"
        cmbCpu.Size = New Size(310, 27)
        cmbCpu.TabIndex = 2
        ' 
        ' lblGpu
        ' 
        lblGpu.Dock = DockStyle.Fill
        lblGpu.Font = New Font("Segoe UI Semibold", 10F, FontStyle.Bold)
        lblGpu.ForeColor = Color.FromArgb(CByte(226), CByte(232), CByte(240))
        lblGpu.Location = New Point(3, 157)
        lblGpu.Name = "lblGpu"
        lblGpu.Size = New Size(304, 25)
        lblGpu.TabIndex = 3
        lblGpu.Text = "كرت الشاشة (GPU)"
        lblGpu.TextAlign = ContentAlignment.BottomRight
        ' 
        ' cmbGpu
        ' 
        cmbGpu.BackColor = Color.FromArgb(CByte(36), CByte(30), CByte(72))
        cmbGpu.Dock = DockStyle.Top
        cmbGpu.DropDownStyle = ComboBoxStyle.DropDownList
        cmbGpu.FlatStyle = FlatStyle.Flat
        cmbGpu.Font = New Font("Segoe UI", 10.25F)
        cmbGpu.ForeColor = Color.White
        cmbGpu.Location = New Point(0, 184)
        cmbGpu.Margin = New Padding(0, 2, 0, 4)
        cmbGpu.Name = "cmbGpu"
        cmbGpu.Size = New Size(310, 27)
        cmbGpu.TabIndex = 4
        ' 
        ' lblRam
        ' 
        lblRam.Dock = DockStyle.Fill
        lblRam.Font = New Font("Segoe UI Semibold", 10F, FontStyle.Bold)
        lblRam.ForeColor = Color.FromArgb(CByte(226), CByte(232), CByte(240))
        lblRam.Location = New Point(3, 218)
        lblRam.Name = "lblRam"
        lblRam.Size = New Size(304, 25)
        lblRam.TabIndex = 5
        lblRam.Text = "الذاكرة العشوائية (RAM)"
        lblRam.TextAlign = ContentAlignment.BottomRight
        ' 
        ' cmbRam
        ' 
        cmbRam.BackColor = Color.FromArgb(CByte(36), CByte(30), CByte(72))
        cmbRam.Dock = DockStyle.Top
        cmbRam.DropDownStyle = ComboBoxStyle.DropDownList
        cmbRam.FlatStyle = FlatStyle.Flat
        cmbRam.Font = New Font("Segoe UI", 10.25F)
        cmbRam.ForeColor = Color.White
        cmbRam.Location = New Point(0, 245)
        cmbRam.Margin = New Padding(0, 2, 0, 4)
        cmbRam.Name = "cmbRam"
        cmbRam.Size = New Size(310, 27)
        cmbRam.TabIndex = 6
        ' 
        ' lblMobo
        ' 
        lblMobo.Dock = DockStyle.Fill
        lblMobo.Font = New Font("Segoe UI Semibold", 10F, FontStyle.Bold)
        lblMobo.ForeColor = Color.FromArgb(CByte(226), CByte(232), CByte(240))
        lblMobo.Location = New Point(3, 279)
        lblMobo.Name = "lblMobo"
        lblMobo.Size = New Size(304, 25)
        lblMobo.TabIndex = 7
        lblMobo.Text = "اللوحة الأم (Motherboard)"
        lblMobo.TextAlign = ContentAlignment.BottomRight
        ' 
        ' cmbMobo
        ' 
        cmbMobo.BackColor = Color.FromArgb(CByte(36), CByte(30), CByte(72))
        cmbMobo.Dock = DockStyle.Top
        cmbMobo.DropDownStyle = ComboBoxStyle.DropDownList
        cmbMobo.FlatStyle = FlatStyle.Flat
        cmbMobo.Font = New Font("Segoe UI", 10.25F)
        cmbMobo.ForeColor = Color.White
        cmbMobo.Location = New Point(0, 306)
        cmbMobo.Margin = New Padding(0, 2, 0, 4)
        cmbMobo.Name = "cmbMobo"
        cmbMobo.Size = New Size(310, 27)
        cmbMobo.TabIndex = 8
        ' 
        ' lblPsu
        ' 
        lblPsu.Dock = DockStyle.Fill
        lblPsu.Font = New Font("Segoe UI Semibold", 10F, FontStyle.Bold)
        lblPsu.ForeColor = Color.FromArgb(CByte(226), CByte(232), CByte(240))
        lblPsu.Location = New Point(3, 340)
        lblPsu.Name = "lblPsu"
        lblPsu.Size = New Size(304, 25)
        lblPsu.TabIndex = 9
        lblPsu.Text = "مزود الطاقة (PSU)"
        lblPsu.TextAlign = ContentAlignment.BottomRight
        ' 
        ' cmbPsu
        ' 
        cmbPsu.BackColor = Color.FromArgb(CByte(36), CByte(30), CByte(72))
        cmbPsu.Dock = DockStyle.Top
        cmbPsu.DropDownStyle = ComboBoxStyle.DropDownList
        cmbPsu.FlatStyle = FlatStyle.Flat
        cmbPsu.Font = New Font("Segoe UI", 10.25F)
        cmbPsu.ForeColor = Color.White
        cmbPsu.Location = New Point(0, 367)
        cmbPsu.Margin = New Padding(0, 2, 0, 4)
        cmbPsu.Name = "cmbPsu"
        cmbPsu.Size = New Size(310, 27)
        cmbPsu.TabIndex = 10
        ' 
        ' lblCase
        ' 
        lblCase.Dock = DockStyle.Fill
        lblCase.Font = New Font("Segoe UI Semibold", 10F, FontStyle.Bold)
        lblCase.ForeColor = Color.FromArgb(CByte(226), CByte(232), CByte(240))
        lblCase.Location = New Point(3, 401)
        lblCase.Name = "lblCase"
        lblCase.Size = New Size(304, 25)
        lblCase.TabIndex = 11
        lblCase.Text = "صندوق الحاسوب (PC Case)"
        lblCase.TextAlign = ContentAlignment.BottomRight
        ' 
        ' cmbCase
        ' 
        cmbCase.BackColor = Color.FromArgb(CByte(36), CByte(30), CByte(72))
        cmbCase.Dock = DockStyle.Top
        cmbCase.DropDownStyle = ComboBoxStyle.DropDownList
        cmbCase.FlatStyle = FlatStyle.Flat
        cmbCase.Font = New Font("Segoe UI", 10.25F)
        cmbCase.ForeColor = Color.White
        cmbCase.Location = New Point(0, 428)
        cmbCase.Margin = New Padding(0, 2, 0, 4)
        cmbCase.Name = "cmbCase"
        cmbCase.Size = New Size(310, 27)
        cmbCase.TabIndex = 12
        ' 
        ' btnAddBuild
        ' 
        btnAddBuild.BackColor = Color.FromArgb(CByte(124), CByte(58), CByte(237))
        btnAddBuild.Cursor = Cursors.Hand
        btnAddBuild.Dock = DockStyle.Fill
        btnAddBuild.FlatAppearance.BorderColor = Color.FromArgb(CByte(167), CByte(139), CByte(250))
        btnAddBuild.FlatAppearance.MouseDownBackColor = Color.FromArgb(CByte(91), CByte(33), CByte(182))
        btnAddBuild.FlatAppearance.MouseOverBackColor = Color.FromArgb(CByte(139), CByte(92), CByte(246))
        btnAddBuild.FlatStyle = FlatStyle.Flat
        btnAddBuild.Font = New Font("Segoe UI Semibold", 11F, FontStyle.Bold)
        btnAddBuild.ForeColor = Color.White
        btnAddBuild.Location = New Point(0, 470)
        btnAddBuild.Margin = New Padding(0, 6, 0, 8)
        btnAddBuild.Name = "btnAddBuild"
        btnAddBuild.Size = New Size(310, 42)
        btnAddBuild.TabIndex = 13
        btnAddBuild.Text = "إضافة / تحديث التجميعة"
        btnAddBuild.UseVisualStyleBackColor = False
        ' 
        ' pnlComponentInfo
        ' 
        pnlComponentInfo.BackColor = Color.FromArgb(CByte(22), CByte(18), CByte(46))
        pnlComponentInfo.Controls.Add(tlpCompInfo)
        pnlComponentInfo.Dock = DockStyle.Fill
        pnlComponentInfo.Location = New Point(0, 524)
        pnlComponentInfo.Margin = New Padding(0, 4, 0, 0)
        pnlComponentInfo.Name = "pnlComponentInfo"
        pnlComponentInfo.Padding = New Padding(12)
        pnlComponentInfo.Size = New Size(310, 226)
        pnlComponentInfo.TabIndex = 14
        ' 
        ' tlpCompInfo
        ' 
        tlpCompInfo.BackColor = Color.FromArgb(CByte(88), CByte(62), CByte(206))
        tlpCompInfo.ColumnCount = 2
        tlpCompInfo.ColumnStyles.Add(New ColumnStyle(SizeType.Percent, 100F))
        tlpCompInfo.ColumnStyles.Add(New ColumnStyle(SizeType.Absolute, 80F))
        tlpCompInfo.Controls.Add(lblComponentTitle, 0, 0)
        tlpCompInfo.Controls.Add(picComponent, 1, 0)
        tlpCompInfo.Controls.Add(lblComponentInfo, 0, 1)
        tlpCompInfo.Dock = DockStyle.Fill
        tlpCompInfo.Location = New Point(12, 12)
        tlpCompInfo.Name = "tlpCompInfo"
        tlpCompInfo.RowCount = 2
        tlpCompInfo.RowStyles.Add(New RowStyle(SizeType.Absolute, 76F))
        tlpCompInfo.RowStyles.Add(New RowStyle(SizeType.Percent, 100F))
        tlpCompInfo.Size = New Size(286, 202)
        tlpCompInfo.TabIndex = 0
        ' 
        ' lblComponentTitle
        ' 
        lblComponentTitle.BackColor = Color.FromArgb(CByte(88), CByte(62), CByte(206))
        lblComponentTitle.Dock = DockStyle.Fill
        lblComponentTitle.Font = New Font("Segoe UI Semibold", 11.5F, FontStyle.Bold)
        lblComponentTitle.ForeColor = Color.White
        lblComponentTitle.Location = New Point(83, 0)
        lblComponentTitle.Name = "lblComponentTitle"
        lblComponentTitle.Padding = New Padding(4)
        lblComponentTitle.Size = New Size(200, 76)
        lblComponentTitle.TabIndex = 0
        lblComponentTitle.Text = "معلومات القطعة المختارة"
        lblComponentTitle.TextAlign = ContentAlignment.MiddleRight
        ' 
        ' picComponent
        ' 
        picComponent.BackColor = Color.FromArgb(CByte(88), CByte(62), CByte(206))
        picComponent.Dock = DockStyle.Fill
        picComponent.Location = New Point(4, 4)
        picComponent.Margin = New Padding(4)
        picComponent.Name = "picComponent"
        picComponent.Size = New Size(72, 68)
        picComponent.TabIndex = 1
        picComponent.TabStop = False
        ' 
        ' lblComponentInfo
        ' 
        lblComponentInfo.BackColor = Color.FromArgb(CByte(88), CByte(62), CByte(206))
        tlpCompInfo.SetColumnSpan(lblComponentInfo, 2)
        lblComponentInfo.Dock = DockStyle.Fill
        lblComponentInfo.Font = New Font("Segoe UI", 10F)
        lblComponentInfo.ForeColor = Color.FromArgb(CByte(245), CByte(243), CByte(255))
        lblComponentInfo.Location = New Point(3, 76)
        lblComponentInfo.Name = "lblComponentInfo"
        lblComponentInfo.Padding = New Padding(4, 6, 4, 2)
        lblComponentInfo.Size = New Size(280, 126)
        lblComponentInfo.TabIndex = 2
        lblComponentInfo.Text = "اختر أي قطعة من القوائم أعلاه لعرض مواصفاتها الكاملة."
        lblComponentInfo.TextAlign = ContentAlignment.TopRight
        ' 
        ' pnlRightSummary
        ' 
        pnlRightSummary.BackColor = Color.FromArgb(CByte(22), CByte(18), CByte(46))
        pnlRightSummary.Controls.Add(tlpRightSummary)
        pnlRightSummary.Dock = DockStyle.Right
        pnlRightSummary.Location = New Point(1006, 0)
        pnlRightSummary.Name = "pnlRightSummary"
        pnlRightSummary.Padding = New Padding(16, 14, 16, 16)
        pnlRightSummary.Size = New Size(374, 780)
        pnlRightSummary.TabIndex = 1
        ' 
        ' tlpRightSummary
        ' 
        tlpRightSummary.ColumnCount = 1
        tlpRightSummary.ColumnStyles.Add(New ColumnStyle(SizeType.Percent, 100F))
        tlpRightSummary.Controls.Add(pnlRightHeader, 0, 0)
        tlpRightSummary.Controls.Add(pnlListCard, 0, 1)
        tlpRightSummary.Controls.Add(pnlCompatBox, 0, 2)
        tlpRightSummary.Controls.Add(pnlRightTotals, 0, 3)
        tlpRightSummary.Controls.Add(tlpQuickActions, 0, 4)
        tlpRightSummary.Dock = DockStyle.Fill
        tlpRightSummary.Location = New Point(16, 14)
        tlpRightSummary.Name = "tlpRightSummary"
        tlpRightSummary.RowCount = 5
        tlpRightSummary.RowStyles.Add(New RowStyle(SizeType.Absolute, 58F))
        tlpRightSummary.RowStyles.Add(New RowStyle(SizeType.Percent, 100F))
        tlpRightSummary.RowStyles.Add(New RowStyle(SizeType.Absolute, 110F))
        tlpRightSummary.RowStyles.Add(New RowStyle(SizeType.Absolute, 114F))
        tlpRightSummary.RowStyles.Add(New RowStyle(SizeType.Absolute, 104F))
        tlpRightSummary.Size = New Size(342, 750)
        tlpRightSummary.TabIndex = 0
        ' 
        ' pnlRightHeader
        ' 
        pnlRightHeader.Controls.Add(lblRightSubtitle)
        pnlRightHeader.Controls.Add(lblRightTitle)
        pnlRightHeader.Dock = DockStyle.Fill
        pnlRightHeader.Location = New Point(3, 3)
        pnlRightHeader.Name = "pnlRightHeader"
        pnlRightHeader.Size = New Size(336, 52)
        pnlRightHeader.TabIndex = 0
        ' 
        ' lblRightSubtitle
        ' 
        lblRightSubtitle.Dock = DockStyle.Top
        lblRightSubtitle.Font = New Font("Segoe UI", 9.5F)
        lblRightSubtitle.ForeColor = Color.FromArgb(CByte(176), CByte(170), CByte(214))
        lblRightSubtitle.Location = New Point(0, 30)
        lblRightSubtitle.Name = "lblRightSubtitle"
        lblRightSubtitle.Size = New Size(336, 22)
        lblRightSubtitle.TabIndex = 0
        lblRightSubtitle.Text = "القطع المختارة، فحص التوافق، والإجراءات السريعة"
        lblRightSubtitle.TextAlign = ContentAlignment.MiddleRight
        ' 
        ' lblRightTitle
        ' 
        lblRightTitle.Dock = DockStyle.Top
        lblRightTitle.Font = New Font("Segoe UI Semibold", 13F, FontStyle.Bold)
        lblRightTitle.ForeColor = Color.White
        lblRightTitle.Location = New Point(0, 0)
        lblRightTitle.Name = "lblRightTitle"
        lblRightTitle.Size = New Size(336, 30)
        lblRightTitle.TabIndex = 1
        lblRightTitle.Text = "ملخص التجميعة وحالة التوافق"
        lblRightTitle.TextAlign = ContentAlignment.MiddleRight
        ' 
        ' pnlListCard
        ' 
        pnlListCard.BackColor = Color.FromArgb(CByte(22), CByte(18), CByte(46))
        pnlListCard.Controls.Add(lstSummary)
        pnlListCard.Dock = DockStyle.Fill
        pnlListCard.Location = New Point(0, 62)
        pnlListCard.Margin = New Padding(0, 4, 0, 8)
        pnlListCard.Name = "pnlListCard"
        pnlListCard.Padding = New Padding(12)
        pnlListCard.Size = New Size(342, 352)
        pnlListCard.TabIndex = 1
        ' 
        ' lstSummary
        ' 
        lstSummary.BackColor = Color.FromArgb(CByte(29), CByte(24), CByte(58))
        lstSummary.BorderStyle = BorderStyle.None
        lstSummary.Dock = DockStyle.Fill
        lstSummary.Font = New Font("Segoe UI", 10F)
        lstSummary.ForeColor = Color.FromArgb(CByte(236), CByte(240), CByte(248))
        lstSummary.IntegralHeight = False
        lstSummary.Location = New Point(12, 12)
        lstSummary.Name = "lstSummary"
        lstSummary.Size = New Size(318, 328)
        lstSummary.TabIndex = 0
        ' 
        ' pnlCompatBox
        ' 
        pnlCompatBox.BackColor = Color.FromArgb(CByte(22), CByte(18), CByte(46))
        pnlCompatBox.Controls.Add(lblCompatibility)
        pnlCompatBox.Controls.Add(lblCompatBoxHeader)
        pnlCompatBox.Dock = DockStyle.Fill
        pnlCompatBox.Location = New Point(0, 422)
        pnlCompatBox.Margin = New Padding(0, 0, 0, 8)
        pnlCompatBox.Name = "pnlCompatBox"
        pnlCompatBox.Padding = New Padding(14, 10, 14, 10)
        pnlCompatBox.Size = New Size(342, 102)
        pnlCompatBox.TabIndex = 2
        ' 
        ' lblCompatibility
        ' 
        lblCompatibility.BackColor = Color.FromArgb(CByte(29), CByte(24), CByte(58))
        lblCompatibility.Dock = DockStyle.Fill
        lblCompatibility.Font = New Font("Segoe UI Semibold", 10F, FontStyle.Bold)
        lblCompatibility.ForeColor = Color.FromArgb(CByte(251), CByte(191), CByte(36))
        lblCompatibility.Location = New Point(14, 34)
        lblCompatibility.Name = "lblCompatibility"
        lblCompatibility.Padding = New Padding(0, 4, 0, 0)
        lblCompatibility.Size = New Size(314, 58)
        lblCompatibility.TabIndex = 0
        lblCompatibility.Text = "غير مكتمل — اختر القطع للتحقق من التوافق."
        lblCompatibility.TextAlign = ContentAlignment.TopRight
        ' 
        ' lblCompatBoxHeader
        ' 
        lblCompatBoxHeader.BackColor = Color.FromArgb(CByte(29), CByte(24), CByte(58))
        lblCompatBoxHeader.Dock = DockStyle.Top
        lblCompatBoxHeader.Font = New Font("Segoe UI Semibold", 10F, FontStyle.Bold)
        lblCompatBoxHeader.ForeColor = Color.FromArgb(CByte(45), CByte(212), CByte(191))
        lblCompatBoxHeader.Location = New Point(14, 10)
        lblCompatBoxHeader.Name = "lblCompatBoxHeader"
        lblCompatBoxHeader.Size = New Size(314, 24)
        lblCompatBoxHeader.TabIndex = 1
        lblCompatBoxHeader.Text = "حالة التوافق الفوري"
        lblCompatBoxHeader.TextAlign = ContentAlignment.MiddleRight
        ' 
        ' pnlRightTotals
        ' 
        pnlRightTotals.BackColor = Color.FromArgb(CByte(22), CByte(18), CByte(46))
        pnlRightTotals.Controls.Add(lblRightTier)
        pnlRightTotals.Controls.Add(lblRightPower)
        pnlRightTotals.Controls.Add(lblRightPrice)
        pnlRightTotals.Dock = DockStyle.Fill
        pnlRightTotals.Location = New Point(0, 532)
        pnlRightTotals.Margin = New Padding(0, 0, 0, 8)
        pnlRightTotals.Name = "pnlRightTotals"
        pnlRightTotals.Padding = New Padding(14, 10, 14, 10)
        pnlRightTotals.Size = New Size(342, 106)
        pnlRightTotals.TabIndex = 3
        ' 
        ' lblRightTier
        ' 
        lblRightTier.BackColor = Color.FromArgb(CByte(29), CByte(24), CByte(58))
        lblRightTier.Dock = DockStyle.Top
        lblRightTier.Font = New Font("Segoe UI", 10.25F)
        lblRightTier.ForeColor = Color.FromArgb(CByte(226), CByte(232), CByte(240))
        lblRightTier.Location = New Point(14, 68)
        lblRightTier.Name = "lblRightTier"
        lblRightTier.Size = New Size(314, 28)
        lblRightTier.TabIndex = 0
        lblRightTier.Text = "فئة التجميعة: لم يتم التجميع بعد"
        lblRightTier.TextAlign = ContentAlignment.MiddleRight
        ' 
        ' lblRightPower
        ' 
        lblRightPower.BackColor = Color.FromArgb(CByte(29), CByte(24), CByte(58))
        lblRightPower.Dock = DockStyle.Top
        lblRightPower.Font = New Font("Segoe UI", 10.25F)
        lblRightPower.ForeColor = Color.FromArgb(CByte(167), CByte(139), CByte(250))
        lblRightPower.Location = New Point(14, 40)
        lblRightPower.Name = "lblRightPower"
        lblRightPower.Size = New Size(314, 28)
        lblRightPower.TabIndex = 1
        lblRightPower.Text = "استهلاك الطاقة المتوقع: 0 واط"
        lblRightPower.TextAlign = ContentAlignment.MiddleRight
        ' 
        ' lblRightPrice
        ' 
        lblRightPrice.BackColor = Color.FromArgb(CByte(29), CByte(24), CByte(58))
        lblRightPrice.Dock = DockStyle.Top
        lblRightPrice.Font = New Font("Segoe UI Semibold", 12F, FontStyle.Bold)
        lblRightPrice.ForeColor = Color.FromArgb(CByte(45), CByte(212), CByte(191))
        lblRightPrice.Location = New Point(14, 10)
        lblRightPrice.Name = "lblRightPrice"
        lblRightPrice.Size = New Size(314, 30)
        lblRightPrice.TabIndex = 2
        lblRightPrice.Text = "السعر الإجمالي: $0.00"
        lblRightPrice.TextAlign = ContentAlignment.MiddleRight
        ' 
        ' tlpQuickActions
        ' 
        tlpQuickActions.ColumnCount = 2
        tlpQuickActions.ColumnStyles.Add(New ColumnStyle(SizeType.Percent, 50F))
        tlpQuickActions.ColumnStyles.Add(New ColumnStyle(SizeType.Percent, 50F))
        tlpQuickActions.Controls.Add(btnCheckCompat, 0, 0)
        tlpQuickActions.Controls.Add(btnShowSummary, 1, 0)
        tlpQuickActions.Controls.Add(btnShowCatalog, 0, 1)
        tlpQuickActions.Controls.Add(btnClear, 1, 1)
        tlpQuickActions.Dock = DockStyle.Fill
        tlpQuickActions.Location = New Point(3, 649)
        tlpQuickActions.Name = "tlpQuickActions"
        tlpQuickActions.RowCount = 2
        tlpQuickActions.RowStyles.Add(New RowStyle(SizeType.Percent, 50F))
        tlpQuickActions.RowStyles.Add(New RowStyle(SizeType.Percent, 50F))
        tlpQuickActions.Size = New Size(336, 98)
        tlpQuickActions.TabIndex = 4
        ' 
        ' btnCheckCompat
        ' 
        btnCheckCompat.BackColor = Color.FromArgb(CByte(20), CByte(184), CByte(166))
        btnCheckCompat.Cursor = Cursors.Hand
        btnCheckCompat.Dock = DockStyle.Fill
        btnCheckCompat.FlatAppearance.BorderColor = Color.FromArgb(CByte(45), CByte(212), CByte(191))
        btnCheckCompat.FlatAppearance.MouseDownBackColor = Color.FromArgb(CByte(13), CByte(148), CByte(136))
        btnCheckCompat.FlatAppearance.MouseOverBackColor = Color.FromArgb(CByte(45), CByte(212), CByte(191))
        btnCheckCompat.FlatStyle = FlatStyle.Flat
        btnCheckCompat.Font = New Font("Segoe UI Semibold", 10F, FontStyle.Bold)
        btnCheckCompat.ForeColor = Color.FromArgb(CByte(15), CByte(23), CByte(42))
        btnCheckCompat.Location = New Point(168, 2)
        btnCheckCompat.Margin = New Padding(4, 2, 0, 4)
        btnCheckCompat.Name = "btnCheckCompat"
        btnCheckCompat.Size = New Size(164, 43)
        btnCheckCompat.TabIndex = 0
        btnCheckCompat.Text = "تحقق من التوافق"
        btnCheckCompat.UseVisualStyleBackColor = False
        ' 
        ' btnShowSummary
        ' 
        btnShowSummary.BackColor = Color.FromArgb(CByte(124), CByte(58), CByte(237))
        btnShowSummary.Cursor = Cursors.Hand
        btnShowSummary.Dock = DockStyle.Fill
        btnShowSummary.FlatAppearance.BorderColor = Color.FromArgb(CByte(167), CByte(139), CByte(250))
        btnShowSummary.FlatAppearance.MouseDownBackColor = Color.FromArgb(CByte(91), CByte(33), CByte(182))
        btnShowSummary.FlatAppearance.MouseOverBackColor = Color.FromArgb(CByte(139), CByte(92), CByte(246))
        btnShowSummary.FlatStyle = FlatStyle.Flat
        btnShowSummary.Font = New Font("Segoe UI Semibold", 10F, FontStyle.Bold)
        btnShowSummary.ForeColor = Color.White
        btnShowSummary.Location = New Point(4, 2)
        btnShowSummary.Margin = New Padding(0, 2, 4, 4)
        btnShowSummary.Name = "btnShowSummary"
        btnShowSummary.Size = New Size(164, 43)
        btnShowSummary.TabIndex = 1
        btnShowSummary.Text = "عرض الملخص"
        btnShowSummary.UseVisualStyleBackColor = False
        ' 
        ' btnShowCatalog
        ' 
        btnShowCatalog.BackColor = Color.FromArgb(CByte(38), CByte(30), CByte(68))
        btnShowCatalog.Cursor = Cursors.Hand
        btnShowCatalog.Dock = DockStyle.Fill
        btnShowCatalog.FlatAppearance.BorderColor = Color.FromArgb(CByte(109), CByte(40), CByte(217))
        btnShowCatalog.FlatAppearance.MouseDownBackColor = Color.FromArgb(CByte(30), CByte(24), CByte(56))
        btnShowCatalog.FlatAppearance.MouseOverBackColor = Color.FromArgb(CByte(55), CByte(44), CByte(96))
        btnShowCatalog.FlatStyle = FlatStyle.Flat
        btnShowCatalog.Font = New Font("Segoe UI Semibold", 10F, FontStyle.Bold)
        btnShowCatalog.ForeColor = Color.FromArgb(CByte(226), CByte(232), CByte(240))
        btnShowCatalog.Location = New Point(168, 53)
        btnShowCatalog.Margin = New Padding(4, 4, 0, 0)
        btnShowCatalog.Name = "btnShowCatalog"
        btnShowCatalog.Size = New Size(164, 45)
        btnShowCatalog.TabIndex = 2
        btnShowCatalog.Text = "عرض الكتالوج الكامل"
        btnShowCatalog.UseVisualStyleBackColor = False
        ' 
        ' btnClear
        ' 
        btnClear.BackColor = Color.FromArgb(CByte(65), CByte(25), CByte(50))
        btnClear.Cursor = Cursors.Hand
        btnClear.Dock = DockStyle.Fill
        btnClear.FlatAppearance.BorderColor = Color.FromArgb(CByte(244), CByte(63), CByte(94))
        btnClear.FlatAppearance.MouseDownBackColor = Color.FromArgb(CByte(88), CByte(28), CByte(60))
        btnClear.FlatAppearance.MouseOverBackColor = Color.FromArgb(CByte(159), CByte(18), CByte(57))
        btnClear.FlatStyle = FlatStyle.Flat
        btnClear.Font = New Font("Segoe UI Semibold", 10F, FontStyle.Bold)
        btnClear.ForeColor = Color.FromArgb(CByte(254), CByte(205), CByte(211))
        btnClear.Location = New Point(4, 53)
        btnClear.Margin = New Padding(0, 4, 4, 0)
        btnClear.Name = "btnClear"
        btnClear.Size = New Size(164, 45)
        btnClear.TabIndex = 3
        btnClear.Text = "مسح التجميعة"
        btnClear.UseVisualStyleBackColor = False
        ' 
        ' pnlCenter
        ' 
        pnlCenter.BackColor = Color.FromArgb(CByte(16), CByte(13), CByte(34))
        pnlCenter.Controls.Add(tlpCenter)
        pnlCenter.Dock = DockStyle.Fill
        pnlCenter.Location = New Point(342, 0)
        pnlCenter.Name = "pnlCenter"
        pnlCenter.Padding = New Padding(20, 14, 20, 16)
        pnlCenter.Size = New Size(664, 780)
        pnlCenter.TabIndex = 0
        ' 
        ' tlpCenter
        ' 
        tlpCenter.ColumnCount = 1
        tlpCenter.ColumnStyles.Add(New ColumnStyle(SizeType.Percent, 100F))
        tlpCenter.Controls.Add(tlpHeader, 0, 0)
        tlpCenter.Controls.Add(pnlKpiRow, 0, 1)
        tlpCenter.Controls.Add(pnlGridCard, 0, 2)
        tlpCenter.Controls.Add(pnlChartCard, 0, 3)
        tlpCenter.Dock = DockStyle.Fill
        tlpCenter.Location = New Point(20, 14)
        tlpCenter.Name = "tlpCenter"
        tlpCenter.RowCount = 4
        tlpCenter.RowStyles.Add(New RowStyle(SizeType.Absolute, 58F))
        tlpCenter.RowStyles.Add(New RowStyle(SizeType.Absolute, 132F))
        tlpCenter.RowStyles.Add(New RowStyle(SizeType.Percent, 58F))
        tlpCenter.RowStyles.Add(New RowStyle(SizeType.Percent, 42F))
        tlpCenter.Size = New Size(624, 750)
        tlpCenter.TabIndex = 0
        ' 
        ' tlpHeader
        ' 
        tlpHeader.BackColor = Color.FromArgb(CByte(16), CByte(13), CByte(34))
        tlpHeader.ColumnCount = 2
        tlpHeader.ColumnStyles.Add(New ColumnStyle(SizeType.Percent, 100F))
        tlpHeader.ColumnStyles.Add(New ColumnStyle(SizeType.Absolute, 260F))
        tlpHeader.Controls.Add(lblDashboardTitle, 0, 0)
        tlpHeader.Controls.Add(lblTierBadge, 1, 0)
        tlpHeader.Dock = DockStyle.Fill
        tlpHeader.Location = New Point(3, 3)
        tlpHeader.Name = "tlpHeader"
        tlpHeader.RowCount = 1
        tlpHeader.RowStyles.Add(New RowStyle(SizeType.Percent, 100F))
        tlpHeader.Size = New Size(618, 52)
        tlpHeader.TabIndex = 0
        ' 
        ' lblDashboardTitle
        ' 
        lblDashboardTitle.Dock = DockStyle.Fill
        lblDashboardTitle.Font = New Font("Segoe UI", 17F, FontStyle.Bold)
        lblDashboardTitle.ForeColor = Color.White
        lblDashboardTitle.Location = New Point(263, 0)
        lblDashboardTitle.Name = "lblDashboardTitle"
        lblDashboardTitle.Size = New Size(352, 52)
        lblDashboardTitle.TabIndex = 0
        lblDashboardTitle.Text = "لوحة تجميع الحاسوب"
        lblDashboardTitle.TextAlign = ContentAlignment.MiddleRight
        ' 
        ' lblTierBadge
        ' 
        lblTierBadge.BackColor = Color.FromArgb(CByte(29), CByte(24), CByte(58))
        lblTierBadge.Dock = DockStyle.Fill
        lblTierBadge.Font = New Font("Segoe UI Semibold", 10.5F, FontStyle.Bold)
        lblTierBadge.ForeColor = Color.FromArgb(CByte(45), CByte(212), CByte(191))
        lblTierBadge.Location = New Point(12, 8)
        lblTierBadge.Margin = New Padding(0, 8, 12, 8)
        lblTierBadge.Name = "lblTierBadge"
        lblTierBadge.Size = New Size(248, 36)
        lblTierBadge.TabIndex = 1
        lblTierBadge.Text = "الفئة: لم يتم التجميع بعد"
        lblTierBadge.TextAlign = ContentAlignment.MiddleCenter
        ' 
        ' pnlKpiRow
        ' 
        pnlKpiRow.ColumnCount = 4
        pnlKpiRow.ColumnStyles.Add(New ColumnStyle(SizeType.Percent, 25F))
        pnlKpiRow.ColumnStyles.Add(New ColumnStyle(SizeType.Percent, 25F))
        pnlKpiRow.ColumnStyles.Add(New ColumnStyle(SizeType.Percent, 25F))
        pnlKpiRow.ColumnStyles.Add(New ColumnStyle(SizeType.Percent, 25F))
        pnlKpiRow.Controls.Add(pnlCardPrice, 0, 0)
        pnlKpiRow.Controls.Add(pnlCardPower, 1, 0)
        pnlKpiRow.Controls.Add(pnlCardCount, 2, 0)
        pnlKpiRow.Controls.Add(pnlCardCompat, 3, 0)
        pnlKpiRow.Dock = DockStyle.Fill
        pnlKpiRow.Location = New Point(3, 61)
        pnlKpiRow.Name = "pnlKpiRow"
        pnlKpiRow.Padding = New Padding(0, 6, 0, 12)
        pnlKpiRow.RowCount = 1
        pnlKpiRow.RowStyles.Add(New RowStyle(SizeType.Percent, 100F))
        pnlKpiRow.Size = New Size(618, 126)
        pnlKpiRow.TabIndex = 1
        ' 
        ' pnlCardPrice
        ' 
        pnlCardPrice.BackColor = Color.FromArgb(CByte(16), CByte(13), CByte(34))
        pnlCardPrice.Controls.Add(lblCardTier)
        pnlCardPrice.Controls.Add(lblTotalPrice)
        pnlCardPrice.Controls.Add(lblCardPriceTitle)
        pnlCardPrice.Dock = DockStyle.Fill
        pnlCardPrice.Location = New Point(469, 6)
        pnlCardPrice.Margin = New Padding(5, 0, 5, 0)
        pnlCardPrice.Name = "pnlCardPrice"
        pnlCardPrice.Padding = New Padding(14, 12, 14, 10)
        pnlCardPrice.Size = New Size(144, 108)
        pnlCardPrice.TabIndex = 0
        ' 
        ' lblCardTier
        ' 
        lblCardTier.BackColor = Color.Transparent
        lblCardTier.Dock = DockStyle.Fill
        lblCardTier.Font = New Font("Segoe UI", 9.5F)
        lblCardTier.ForeColor = Color.FromArgb(CByte(221), CByte(214), CByte(254))
        lblCardTier.Location = New Point(14, 76)
        lblCardTier.Name = "lblCardTier"
        lblCardTier.Size = New Size(116, 22)
        lblCardTier.TabIndex = 0
        lblCardTier.Text = "الفئة: لم يتم التجميع بعد"
        lblCardTier.TextAlign = ContentAlignment.MiddleRight
        ' 
        ' lblTotalPrice
        ' 
        lblTotalPrice.BackColor = Color.Transparent
        lblTotalPrice.Dock = DockStyle.Top
        lblTotalPrice.Font = New Font("Segoe UI", 17.5F, FontStyle.Bold)
        lblTotalPrice.ForeColor = Color.White
        lblTotalPrice.Location = New Point(14, 36)
        lblTotalPrice.Name = "lblTotalPrice"
        lblTotalPrice.Size = New Size(116, 40)
        lblTotalPrice.TabIndex = 1
        lblTotalPrice.Text = "$0.00"
        lblTotalPrice.TextAlign = ContentAlignment.MiddleRight
        ' 
        ' lblCardPriceTitle
        ' 
        lblCardPriceTitle.BackColor = Color.Transparent
        lblCardPriceTitle.Dock = DockStyle.Top
        lblCardPriceTitle.Font = New Font("Segoe UI Semibold", 10.5F, FontStyle.Bold)
        lblCardPriceTitle.ForeColor = Color.FromArgb(CByte(237), CByte(233), CByte(254))
        lblCardPriceTitle.Location = New Point(14, 12)
        lblCardPriceTitle.Name = "lblCardPriceTitle"
        lblCardPriceTitle.Size = New Size(116, 24)
        lblCardPriceTitle.TabIndex = 2
        lblCardPriceTitle.Text = "السعر الإجمالي"
        lblCardPriceTitle.TextAlign = ContentAlignment.MiddleRight
        ' 
        ' pnlCardPower
        ' 
        pnlCardPower.BackColor = Color.FromArgb(CByte(16), CByte(13), CByte(34))
        pnlCardPower.Controls.Add(lblCardRecPsu)
        pnlCardPower.Controls.Add(lblTotalPower)
        pnlCardPower.Controls.Add(lblCardPowerTitle)
        pnlCardPower.Dock = DockStyle.Fill
        pnlCardPower.Location = New Point(315, 6)
        pnlCardPower.Margin = New Padding(5, 0, 5, 0)
        pnlCardPower.Name = "pnlCardPower"
        pnlCardPower.Padding = New Padding(14, 12, 14, 10)
        pnlCardPower.Size = New Size(144, 108)
        pnlCardPower.TabIndex = 1
        ' 
        ' lblCardRecPsu
        ' 
        lblCardRecPsu.BackColor = Color.Transparent
        lblCardRecPsu.Dock = DockStyle.Fill
        lblCardRecPsu.Font = New Font("Segoe UI", 9.5F)
        lblCardRecPsu.ForeColor = Color.FromArgb(CByte(224), CByte(242), CByte(254))
        lblCardRecPsu.Location = New Point(14, 76)
        lblCardRecPsu.Name = "lblCardRecPsu"
        lblCardRecPsu.Size = New Size(116, 22)
        lblCardRecPsu.TabIndex = 0
        lblCardRecPsu.Text = "الموصى به: 100 واط+"
        lblCardRecPsu.TextAlign = ContentAlignment.MiddleRight
        ' 
        ' lblTotalPower
        ' 
        lblTotalPower.BackColor = Color.Transparent
        lblTotalPower.Dock = DockStyle.Top
        lblTotalPower.Font = New Font("Segoe UI", 17.5F, FontStyle.Bold)
        lblTotalPower.ForeColor = Color.White
        lblTotalPower.Location = New Point(14, 36)
        lblTotalPower.Name = "lblTotalPower"
        lblTotalPower.Size = New Size(116, 40)
        lblTotalPower.TabIndex = 1
        lblTotalPower.Text = "0 واط"
        lblTotalPower.TextAlign = ContentAlignment.MiddleRight
        ' 
        ' lblCardPowerTitle
        ' 
        lblCardPowerTitle.BackColor = Color.Transparent
        lblCardPowerTitle.Dock = DockStyle.Top
        lblCardPowerTitle.Font = New Font("Segoe UI Semibold", 10.5F, FontStyle.Bold)
        lblCardPowerTitle.ForeColor = Color.FromArgb(CByte(224), CByte(242), CByte(254))
        lblCardPowerTitle.Location = New Point(14, 12)
        lblCardPowerTitle.Name = "lblCardPowerTitle"
        lblCardPowerTitle.Size = New Size(116, 24)
        lblCardPowerTitle.TabIndex = 2
        lblCardPowerTitle.Text = "استهلاك الطاقة"
        lblCardPowerTitle.TextAlign = ContentAlignment.MiddleRight
        ' 
        ' pnlCardCount
        ' 
        pnlCardCount.BackColor = Color.FromArgb(CByte(16), CByte(13), CByte(34))
        pnlCardCount.Controls.Add(lblCardAvgPrice)
        pnlCardCount.Controls.Add(lblCardCount)
        pnlCardCount.Controls.Add(lblCardCountTitle)
        pnlCardCount.Dock = DockStyle.Fill
        pnlCardCount.Location = New Point(161, 6)
        pnlCardCount.Margin = New Padding(5, 0, 5, 0)
        pnlCardCount.Name = "pnlCardCount"
        pnlCardCount.Padding = New Padding(14, 12, 14, 10)
        pnlCardCount.Size = New Size(144, 108)
        pnlCardCount.TabIndex = 2
        ' 
        ' lblCardAvgPrice
        ' 
        lblCardAvgPrice.BackColor = Color.Transparent
        lblCardAvgPrice.Dock = DockStyle.Fill
        lblCardAvgPrice.Font = New Font("Segoe UI", 9.5F)
        lblCardAvgPrice.ForeColor = Color.FromArgb(CByte(233), CByte(213), CByte(255))
        lblCardAvgPrice.Location = New Point(14, 76)
        lblCardAvgPrice.Name = "lblCardAvgPrice"
        lblCardAvgPrice.Size = New Size(116, 22)
        lblCardAvgPrice.TabIndex = 0
        lblCardAvgPrice.Text = "المتوسط: $0.00"
        lblCardAvgPrice.TextAlign = ContentAlignment.MiddleRight
        ' 
        ' lblCardCount
        ' 
        lblCardCount.BackColor = Color.Transparent
        lblCardCount.Dock = DockStyle.Top
        lblCardCount.Font = New Font("Segoe UI", 17.5F, FontStyle.Bold)
        lblCardCount.ForeColor = Color.White
        lblCardCount.Location = New Point(14, 36)
        lblCardCount.Name = "lblCardCount"
        lblCardCount.Size = New Size(116, 40)
        lblCardCount.TabIndex = 1
        lblCardCount.Text = "0 / 6"
        lblCardCount.TextAlign = ContentAlignment.MiddleRight
        ' 
        ' lblCardCountTitle
        ' 
        lblCardCountTitle.BackColor = Color.Transparent
        lblCardCountTitle.Dock = DockStyle.Top
        lblCardCountTitle.Font = New Font("Segoe UI Semibold", 10.5F, FontStyle.Bold)
        lblCardCountTitle.ForeColor = Color.FromArgb(CByte(243), CByte(232), CByte(255))
        lblCardCountTitle.Location = New Point(14, 12)
        lblCardCountTitle.Name = "lblCardCountTitle"
        lblCardCountTitle.Size = New Size(116, 24)
        lblCardCountTitle.TabIndex = 2
        lblCardCountTitle.Text = "عدد القطع"
        lblCardCountTitle.TextAlign = ContentAlignment.MiddleRight
        ' 
        ' pnlCardCompat
        ' 
        pnlCardCompat.BackColor = Color.FromArgb(CByte(16), CByte(13), CByte(34))
        pnlCardCompat.Controls.Add(lblCardCompatSub)
        pnlCardCompat.Controls.Add(lblCardCompatStatus)
        pnlCardCompat.Controls.Add(lblCardCompatTitle)
        pnlCardCompat.Dock = DockStyle.Fill
        pnlCardCompat.Location = New Point(5, 6)
        pnlCardCompat.Margin = New Padding(5, 0, 5, 0)
        pnlCardCompat.Name = "pnlCardCompat"
        pnlCardCompat.Padding = New Padding(14, 12, 14, 10)
        pnlCardCompat.Size = New Size(146, 108)
        pnlCardCompat.TabIndex = 3
        ' 
        ' lblCardCompatSub
        ' 
        lblCardCompatSub.BackColor = Color.Transparent
        lblCardCompatSub.Dock = DockStyle.Fill
        lblCardCompatSub.Font = New Font("Segoe UI", 9.5F)
        lblCardCompatSub.ForeColor = Color.FromArgb(CByte(204), CByte(251), CByte(241))
        lblCardCompatSub.Location = New Point(14, 76)
        lblCardCompatSub.Name = "lblCardCompatSub"
        lblCardCompatSub.Size = New Size(118, 22)
        lblCardCompatSub.TabIndex = 0
        lblCardCompatSub.Text = "اختر القطع للتحقق"
        lblCardCompatSub.TextAlign = ContentAlignment.MiddleRight
        ' 
        ' lblCardCompatStatus
        ' 
        lblCardCompatStatus.BackColor = Color.Transparent
        lblCardCompatStatus.Dock = DockStyle.Top
        lblCardCompatStatus.Font = New Font("Segoe UI", 15.5F, FontStyle.Bold)
        lblCardCompatStatus.ForeColor = Color.White
        lblCardCompatStatus.Location = New Point(14, 36)
        lblCardCompatStatus.Name = "lblCardCompatStatus"
        lblCardCompatStatus.Size = New Size(118, 40)
        lblCardCompatStatus.TabIndex = 1
        lblCardCompatStatus.Text = "غير مكتمل"
        lblCardCompatStatus.TextAlign = ContentAlignment.MiddleRight
        ' 
        ' lblCardCompatTitle
        ' 
        lblCardCompatTitle.BackColor = Color.Transparent
        lblCardCompatTitle.Dock = DockStyle.Top
        lblCardCompatTitle.Font = New Font("Segoe UI Semibold", 10.5F, FontStyle.Bold)
        lblCardCompatTitle.ForeColor = Color.FromArgb(CByte(240), CByte(253), CByte(250))
        lblCardCompatTitle.Location = New Point(14, 12)
        lblCardCompatTitle.Name = "lblCardCompatTitle"
        lblCardCompatTitle.Size = New Size(118, 24)
        lblCardCompatTitle.TabIndex = 2
        lblCardCompatTitle.Text = "حالة التوافق"
        lblCardCompatTitle.TextAlign = ContentAlignment.MiddleRight
        ' 
        ' pnlGridCard
        ' 
        pnlGridCard.BackColor = Color.FromArgb(CByte(16), CByte(13), CByte(34))
        pnlGridCard.Controls.Add(dgvBuild)
        pnlGridCard.Controls.Add(lblBuildGridTitle)
        pnlGridCard.Dock = DockStyle.Fill
        pnlGridCard.Location = New Point(0, 192)
        pnlGridCard.Margin = New Padding(0, 2, 0, 10)
        pnlGridCard.Name = "pnlGridCard"
        pnlGridCard.Padding = New Padding(16, 12, 16, 14)
        pnlGridCard.Size = New Size(624, 312)
        pnlGridCard.TabIndex = 2
        ' 
        ' dgvBuild
        ' 
        dgvBuild.AllowUserToAddRows = False
        dgvBuild.AllowUserToDeleteRows = False
        dgvBuild.AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill
        dgvBuild.BackgroundColor = Color.FromArgb(CByte(29), CByte(24), CByte(58))
        dgvBuild.BorderStyle = BorderStyle.None
        dgvBuild.ColumnHeadersHeight = 42
        dgvBuild.Dock = DockStyle.Fill
        dgvBuild.Location = New Point(16, 48)
        dgvBuild.Name = "dgvBuild"
        dgvBuild.ReadOnly = True
        dgvBuild.RowHeadersVisible = False
        dgvBuild.SelectionMode = DataGridViewSelectionMode.FullRowSelect
        dgvBuild.Size = New Size(592, 250)
        dgvBuild.TabIndex = 0
        ' 
        ' lblBuildGridTitle
        ' 
        lblBuildGridTitle.BackColor = Color.FromArgb(CByte(29), CByte(24), CByte(58))
        lblBuildGridTitle.Dock = DockStyle.Top
        lblBuildGridTitle.Font = New Font("Segoe UI Semibold", 12F, FontStyle.Bold)
        lblBuildGridTitle.ForeColor = Color.White
        lblBuildGridTitle.Location = New Point(16, 12)
        lblBuildGridTitle.Name = "lblBuildGridTitle"
        lblBuildGridTitle.Size = New Size(592, 36)
        lblBuildGridTitle.TabIndex = 1
        lblBuildGridTitle.Text = "جدول مكونات الحاسوب المختارة"
        lblBuildGridTitle.TextAlign = ContentAlignment.MiddleRight
        ' 
        ' pnlChartCard
        ' 
        pnlChartCard.BackColor = Color.FromArgb(CByte(16), CByte(13), CByte(34))
        pnlChartCard.Controls.Add(picBuildVisual)
        pnlChartCard.Controls.Add(lblStats)
        pnlChartCard.Dock = DockStyle.Fill
        pnlChartCard.Location = New Point(0, 516)
        pnlChartCard.Margin = New Padding(0, 2, 0, 0)
        pnlChartCard.Name = "pnlChartCard"
        pnlChartCard.Padding = New Padding(16, 12, 16, 12)
        pnlChartCard.Size = New Size(624, 234)
        pnlChartCard.TabIndex = 3
        ' 
        ' picBuildVisual
        ' 
        picBuildVisual.BackColor = Color.FromArgb(CByte(29), CByte(24), CByte(58))
        picBuildVisual.Dock = DockStyle.Fill
        picBuildVisual.Location = New Point(16, 12)
        picBuildVisual.Name = "picBuildVisual"
        picBuildVisual.Size = New Size(592, 170)
        picBuildVisual.TabIndex = 0
        picBuildVisual.TabStop = False
        ' 
        ' lblStats
        ' 
        lblStats.BackColor = Color.FromArgb(CByte(29), CByte(24), CByte(58))
        lblStats.Dock = DockStyle.Bottom
        lblStats.Font = New Font("Segoe UI", 10F)
        lblStats.ForeColor = Color.FromArgb(CByte(226), CByte(232), CByte(240))
        lblStats.Location = New Point(16, 182)
        lblStats.Name = "lblStats"
        lblStats.Padding = New Padding(4, 6, 4, 0)
        lblStats.Size = New Size(592, 40)
        lblStats.TabIndex = 1
        lblStats.Text = "الإحصائيات: 0 / 6 قطع مختارة."
        lblStats.TextAlign = ContentAlignment.MiddleRight
        ' 
        ' Form1
        ' 
        AutoScaleDimensions = New SizeF(7F, 17F)
        AutoScaleMode = AutoScaleMode.Font
        BackColor = Color.FromArgb(CByte(16), CByte(13), CByte(34))
        ClientSize = New Size(1380, 780)
        Controls.Add(pnlCenter)
        Controls.Add(pnlRightSummary)
        Controls.Add(pnlSidebar)
        Font = New Font("Segoe UI", 10F)
        MinimumSize = New Size(1180, 720)
        Name = "Form1"
        RightToLeft = RightToLeft.Yes
        RightToLeftLayout = True
        StartPosition = FormStartPosition.CenterScreen
        Text = "منصة تجميع الحاسوب - NEXUS PC BUILDER"
        pnlSidebar.ResumeLayout(False)
        tlpSidebar.ResumeLayout(False)
        pnlBrandBlock.ResumeLayout(False)
        pnlComponentInfo.ResumeLayout(False)
        tlpCompInfo.ResumeLayout(False)
        CType(picComponent, ComponentModel.ISupportInitialize).EndInit()
        pnlRightSummary.ResumeLayout(False)
        tlpRightSummary.ResumeLayout(False)
        pnlRightHeader.ResumeLayout(False)
        pnlListCard.ResumeLayout(False)
        pnlCompatBox.ResumeLayout(False)
        pnlRightTotals.ResumeLayout(False)
        tlpQuickActions.ResumeLayout(False)
        pnlCenter.ResumeLayout(False)
        tlpCenter.ResumeLayout(False)
        tlpHeader.ResumeLayout(False)
        pnlKpiRow.ResumeLayout(False)
        pnlCardPrice.ResumeLayout(False)
        pnlCardPower.ResumeLayout(False)
        pnlCardCount.ResumeLayout(False)
        pnlCardCompat.ResumeLayout(False)
        pnlGridCard.ResumeLayout(False)
        CType(dgvBuild, ComponentModel.ISupportInitialize).EndInit()
        pnlChartCard.ResumeLayout(False)
        CType(picBuildVisual, ComponentModel.ISupportInitialize).EndInit()
        ResumeLayout(False)
    End Sub

End Class
