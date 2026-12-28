' =============================================================================
' PcDataModule.vb
' وحدة بيانات تعليمية تخزّن الثوابت (Const) والمصفوفات أحادية البعد (1D Arrays)
' للفئات الست لمكونات الحاسوب: المعالج، كرت الشاشة، الذاكرة، اللوحة الأم، مزود الطاقة، الصندوق.
' =============================================================================

Public Module PcDataModule

    ' --- الثوابت الأساسية للتطبيق ---
    Public Const APP_TITLE As String = "منصة تجميع الحاسوب - NEXUS PC BUILDER"
    Public Const UI_FONT_FAMILY As String = "Segoe UI"
    Public Const CATEGORY_COUNT As Integer = 6
    Public Const CURRENCY_SYMBOL As String = "$"
    Public Const PSU_SAFETY_MARGIN_WATTS As Integer = 100
    Public Const BUDGET_TIER_LIMIT As Double = 1000.0
    Public Const MIDRANGE_TIER_LIMIT As Double = 1800.0

    ' --- ثوابت فهارس الفئات (تُستخدم مع Select Case والمصفوفات) ---
    Public Const CAT_CPU As Integer = 0
    Public Const CAT_GPU As Integer = 1
    Public Const CAT_RAM As Integer = 2
    Public Const CAT_MOBO As Integer = 3
    Public Const CAT_PSU As Integer = 4
    Public Const CAT_CASE As Integer = 5

    Public ReadOnly CategoryTitles() As String = {
        "المعالج", "كرت الشاشة", "الذاكرة العشوائية", "اللوحة الأم", "مزود الطاقة", "صندوق الحاسوب"
    }

    ' --- 1. مصفوفات المعالج (CPU) ---
    Public ReadOnly CpuNames() As String = {
        "Intel Core i5-12400F",
        "Intel Core i5-13600K",
        "Intel Core i7-14700K",
        "AMD Ryzen 5 5600X",
        "AMD Ryzen 7 7800X3D"
    }
    Public ReadOnly CpuPrices() As Double = {119.0, 249.0, 359.0, 129.0, 399.0}
    Public ReadOnly CpuPowers() As Integer = {65, 125, 125, 65, 120}
    Public ReadOnly CpuSockets() As String = {"LGA1700", "LGA1700", "LGA1700", "AM4", "AM5"}
    Public ReadOnly CpuSpecs() As String = {
        "6 أنوية / 12 خيط • 4.4 GHz • مقبس LGA1700",
        "14 نواة / 20 خيط • 5.1 GHz • مقبس LGA1700",
        "20 نواة / 28 خيط • 5.6 GHz • مقبس LGA1700",
        "6 أنوية / 12 خيط • 4.6 GHz • مقبس AM4",
        "8 أنوية / 16 خيط • 5.0 GHz • مقبس AM5"
    }

    ' --- 2. مصفوفات كرت الشاشة (GPU) ---
    Public ReadOnly GpuNames() As String = {
        "NVIDIA GeForce RTX 4060",
        "NVIDIA GeForce RTX 4070 SUPER",
        "NVIDIA GeForce RTX 4080 SUPER",
        "AMD Radeon RX 7800 XT",
        "Intel Arc B580 Limited"
    }
    Public ReadOnly GpuPrices() As Double = {299.0, 599.0, 999.0, 489.0, 249.0}
    Public ReadOnly GpuPowers() As Integer = {115, 220, 320, 263, 190}
    Public ReadOnly GpuLengthsMm() As Integer = {240, 267, 310, 267, 272}
    Public ReadOnly GpuSpecs() As String = {
        "ذاكرة 8GB GDDR6 • طول 240 مم • دقة 1080p",
        "ذاكرة 12GB GDDR6X • طول 267 مم • دقة 1440p",
        "ذاكرة 16GB GDDR6X • طول 310 مم • دقة 4K",
        "ذاكرة 16GB GDDR6 • طول 267 مم • دقة 1440p",
        "ذاكرة 12GB GDDR6 • طول 272 مم • دقة 1080p/1440p"
    }

    ' --- 3. مصفوفات الذاكرة العشوائية (RAM) ---
    Public ReadOnly RamNames() As String = {
        "Corsair Vengeance LPX 16GB DDR4-3200",
        "G.Skill Ripjaws V 32GB DDR4-3600",
        "Corsair Vengeance RGB 32GB DDR5-6000",
        "G.Skill Trident Z5 Neo 32GB DDR5-6000",
        "Kingston FURY Beast 64GB DDR5-6400"
    }
    Public ReadOnly RamPrices() As Double = {39.0, 64.0, 114.0, 119.0, 219.0}
    Public ReadOnly RamPowers() As Integer = {6, 8, 10, 10, 12}
    Public ReadOnly RamTypes() As String = {"DDR4", "DDR4", "DDR5", "DDR5", "DDR5"}
    Public ReadOnly RamSpecs() As String = {
        "سعة 16GB (2x8GB) • DDR4-3200 CL16",
        "سعة 32GB (2x16GB) • DDR4-3600 CL16",
        "سعة 32GB (2x16GB) • DDR5-6000 CL30",
        "سعة 32GB (2x16GB) • DDR5-6000 CL30",
        "سعة 64GB (2x32GB) • DDR5-6400 CL32"
    }

    ' --- 4. مصفوفات اللوحة الأم (Motherboard) ---
    Public ReadOnly MoboNames() As String = {
        "MSI PRO B760M-P DDR4",
        "ASUS ROG STRIX Z790-F WIFI II",
        "ASRock B550 Steel Legend",
        "ASUS TUF GAMING B650-PLUS WIFI",
        "MSI MAG X870 TOMAHAWK WIFI"
    }
    Public ReadOnly MoboPrices() As Double = {109.0, 379.0, 139.0, 189.0, 289.0}
    Public ReadOnly MoboPowers() As Integer = {22, 35, 22, 25, 35}
    Public ReadOnly MoboSockets() As String = {"LGA1700", "LGA1700", "AM4", "AM5", "AM5"}
    Public ReadOnly MoboRamTypes() As String = {"DDR4", "DDR5", "DDR4", "DDR5", "DDR5"}
    Public ReadOnly MoboSpecs() As String = {
        "مقبس LGA1700 • حجم Micro-ATX • DDR4",
        "مقبس LGA1700 • حجم ATX • DDR5",
        "مقبس AM4 • حجم ATX • DDR4",
        "مقبس AM5 • حجم ATX • DDR5",
        "مقبس AM5 • حجم ATX • DDR5"
    }

    ' --- 5. مصفوفات مزود الطاقة (PSU) ---
    Public ReadOnly PsuNames() As String = {
        "EVGA SuperNOVA 550W Bronze",
        "Corsair RM750e 750W Gold",
        "Seasonic FOCUS GX-850 850W Gold",
        "MSI MPG A1000G 1000W Gold"
    }
    Public ReadOnly PsuPrices() As Double = {59.0, 99.0, 139.0, 169.0}
    Public ReadOnly PsuWattages() As Integer = {550, 750, 850, 1000}
    Public ReadOnly PsuSpecs() As String = {
        "قدرة 550 واط • كفاءة 80+ Bronze",
        "قدرة 750 واط • كفاءة 80+ Gold • معياري",
        "قدرة 850 واط • كفاءة 80+ Gold • ATX 3.0",
        "قدرة 1000 واط • كفاءة 80+ Gold • PCIe 5.0"
    }

    ' --- 6. مصفوفات صندوق الحاسوب (PC Case) ---
    Public ReadOnly CaseNames() As String = {
        "Cooler Master Q300L Mini Tower",
        "Corsair 4000D Airflow",
        "Fractal Design North",
        "Lian Li O11 Dynamic EVO"
    }
    Public ReadOnly CasePrices() As Double = {49.0, 104.0, 139.0, 159.0}
    Public ReadOnly CasePowers() As Integer = {4, 6, 6, 8}
    Public ReadOnly CaseMaxGpuMm() As Integer = {295, 360, 355, 426}
    Public ReadOnly CaseSpecs() As String = {
        "حجم مدمج • أقصى طول GPU: 295 مم",
        "برج متوسط • أقصى طول GPU: 360 مم",
        "واجهة تهوية • أقصى طول GPU: 355 مم",
        "عرض زجاجي مزدوج • أقصى طول GPU: 426 مم"
    }

End Module
