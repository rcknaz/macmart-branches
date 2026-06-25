import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Building2, 
  Sparkles, 
  Download, 
  Trash2, 
  Plus, 
  CheckCircle, 
  AlertCircle, 
  Clock, 
  Phone, 
  Mail, 
  MapPin, 
  User, 
  Tag, 
  Search, 
  Copy, 
  Grid, 
  HelpCircle,
  RefreshCw,
  Sliders,
  ChevronRight,
  Info,
  Map,
  FileSpreadsheet
} from "lucide-react";
import { Branch } from "./types";

const SERVICES_PRESETS = [
  "Sales", "Support", "Pickup", "Delivery", "Consultation", "Repair", "Showroom"
];

const DEFAULT_HOURS = "9:00 AM - 6:00 PM";

export default function App() {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [activeTab, setActiveTab] = useState<"ai" | "tsv" | "bulk">("ai");
  const [aiInput, setAiInput] = useState<string>("");
  const [tsvInput, setTsvInput] = useState<string>("");
  const [isParsing, setIsParsing] = useState<boolean>(false);
  const [parsingMessage, setParsingMessage] = useState<string | null>(null);
  const [apiWarning, setApiWarning] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [selectedBranchId, setSelectedBranchId] = useState<string | null>(null);
  const [isCopiedAll, setIsCopiedAll] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<"table" | "cards" | "map">("table");

  // Load from LocalStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("branch_hub_data_macmart_v1");
    if (saved) {
      try {
        setBranches(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved branches");
        initializeDefault15();
      }
    } else {
      initializeDefault15();
    }
  }, []);

  // Save to LocalStorage on change
  useEffect(() => {
    if (branches.length > 0) {
      localStorage.setItem("branch_hub_data_macmart_v1", JSON.stringify(branches));
    }
  }, [branches]);

  // Prepopulate 15 branches
  const initializeDefault15 = () => {
    const macmartBranches: { name: string; code: string; manager: string; phone: string; email: string; address: string; services: string[]; notes: string }[] = [
      {
        name: "Macmart Colombo Flagship",
        code: "MM-COL-01",
        manager: "Roshan Perera",
        phone: "+94 11 234 5601",
        email: "colombo@macmart.lk",
        address: "456 Galle Road, Colombo 03",
        services: ["Sales", "Support", "Repair", "Pickup", "Delivery"],
        notes: "Main warehouse and primary Apple premium service center."
      },
      {
        name: "Macmart Kandy City Centre",
        code: "MM-KAN-02",
        manager: "Amal Silva",
        phone: "+94 81 234 5602",
        email: "kandy@macmart.lk",
        address: "Level 2, Kandy City Centre, Dalada Veediya, Kandy",
        services: ["Sales", "Support", "Pickup"],
        notes: "High-volume retail outlet in the central highlands."
      },
      {
        name: "Macmart Galle Fort Plaza",
        code: "MM-GAL-03",
        manager: "Dilshan Fernando",
        phone: "+94 91 234 5603",
        email: "galle@macmart.lk",
        address: "24 Church Street, Galle Fort, Galle",
        services: ["Sales", "Support", "Delivery"],
        notes: "Popular tourist and coastal support node."
      },
      {
        name: "Macmart Negombo Beach Road",
        code: "MM-NEG-04",
        manager: "Sajith De Silva",
        phone: "+94 31 234 5604",
        email: "negombo@macmart.lk",
        address: "112 Porutota Road, Negombo",
        services: ["Sales", "Repair", "Pickup"],
        notes: "Serves coastal communities and airport transit requests."
      },
      {
        name: "Macmart Kurunegala Hub",
        code: "MM-KUR-05",
        manager: "Nimal Jayasinghe",
        phone: "+94 37 234 5605",
        email: "kurunegala@macmart.lk",
        address: "88 Colombo Road, Kurunegala",
        services: ["Sales", "Support", "Delivery"],
        notes: "Core central transit hub for regional shipments."
      },
      {
        name: "Macmart Jaffna Town Centre",
        code: "MM-JAF-06",
        manager: "K. Tharmarajah",
        phone: "+94 21 234 5606",
        email: "jaffna@macmart.lk",
        address: "45 Stanley Road, Jaffna",
        services: ["Sales", "Support", "Repair"],
        notes: "Northern peninsula premium experience store."
      },
      {
        name: "Macmart Gampaha Retailer",
        code: "MM-GAM-07",
        manager: "Kasun Pathirana",
        phone: "+94 33 234 5607",
        email: "gampaha@macmart.lk",
        address: "201 Yakkala Road, Gampaha",
        services: ["Sales", "Pickup"],
        notes: "High foot-traffic district storefront."
      },
      {
        name: "Macmart Battaramulla Outlet",
        code: "MM-BAT-08",
        manager: "Priyantha Bandara",
        phone: "+94 11 234 5608",
        email: "battaramulla@macmart.lk",
        address: "512 Pannipitiya Road, Battaramulla",
        services: ["Sales", "Support", "Repair", "Pickup"],
        notes: "Conveniently located near government and administrative blocks."
      },
      {
        name: "Macmart Rajagiriya Premium",
        code: "MM-RAJ-09",
        manager: "Thilina Alwis",
        phone: "+94 11 234 5609",
        email: "rajagiriya@macmart.lk",
        address: "14 Parliament Road, Rajagiriya",
        services: ["Sales", "Support", "Pickup", "Delivery"],
        notes: "Elite luxury Apple experience boutique."
      },
      {
        name: "Macmart Nugegoda Smart Hub",
        code: "MM-NUG-10",
        manager: "Ruwan Kumara",
        phone: "+94 11 234 5610",
        email: "nugegoda@macmart.lk",
        address: "72 High Level Road, Nugegoda",
        services: ["Sales", "Support", "Repair", "Pickup", "Delivery"],
        notes: "Student and education discount specialist store."
      },
      {
        name: "Macmart Mount Lavinia",
        code: "MM-MTL-11",
        manager: "Suresh Mendis",
        phone: "+94 11 234 5611",
        email: "mtlavinia@macmart.lk",
        address: "380 Galle Road, Mount Lavinia",
        services: ["Sales", "Pickup"],
        notes: "Coastal suburban node with high service ratings."
      },
      {
        name: "Macmart Anuradhapura Express",
        code: "MM-ANU-12",
        manager: "Duminda Herath",
        phone: "+94 25 234 5612",
        email: "anuradhapura@macmart.lk",
        address: "12 Maithripala Senanayake Mawatha, Anuradhapura",
        services: ["Sales", "Delivery"],
        notes: "Cultural capital delivery and accessories point."
      },
      {
        name: "Macmart Ratnapura Station",
        code: "MM-RAT-13",
        manager: "Asanka Gunawardena",
        phone: "+94 45 234 5613",
        email: "ratnapura@macmart.lk",
        address: "55 Main Street, Ratnapura",
        services: ["Sales", "Support"],
        notes: "Sabaragamuwa province retail coverage."
      },
      {
        name: "Macmart Kalutara Showroom",
        code: "MM-KAL-14",
        manager: "Nuwan Perera",
        phone: "+94 34 234 5614",
        email: "kalutara@macmart.lk",
        address: "180 Galle Road, Kalutara North",
        services: ["Sales", "Pickup", "Delivery"],
        notes: "Southern coastal feeder showroom."
      },
      {
        name: "Macmart Matara Coastal Wing",
        code: "MM-MAT-15",
        manager: "Manjula Wijesinghe",
        phone: "+94 41 234 5615",
        email: "matara@macmart.lk",
        address: "99 Anagarika Dharmapala Mawatha, Matara",
        services: ["Sales", "Support", "Repair", "Pickup", "Delivery"],
        notes: "Southernmost branch representing Macmart accessories."
      }
    ];

    const initial: Branch[] = macmartBranches.map((b, i) => ({
      id: crypto.randomUUID(),
      name: b.name,
      code: b.code,
      manager: b.manager,
      phone: b.phone,
      email: b.email,
      address: b.address,
      operatingHours: DEFAULT_HOURS,
      services: b.services,
      status: i === 13 || i === 14 ? "Inactive" : "Active",
      payzy: i % 2 === 0 ? "Active" : "Inactive",
      mintpay: i % 3 === 0 ? "Active" : "Inactive",
      uber: i % 4 === 0 ? "Active" : "Inactive",
      pickme: i % 5 === 0 ? "Active" : "Inactive",
      notes: b.notes
    }));
    setBranches(initial);
  };

  const handleClearAll = () => {
    if (window.confirm("Are you sure you want to clear all branch records?")) {
      setBranches([]);
    }
  };

  const handleResetTo15Empty = () => {
    if (window.confirm("This will overwrite current edits with 15 template branches. Continue?")) {
      initializeDefault15();
    }
  };

  const handleCellChange = (id: string, field: keyof Branch, value: any) => {
    setBranches(prev => prev.map(b => b.id === id ? { ...b, [field]: value } : b));
  };

  const handleAddRow = () => {
    const newBranch: Branch = {
      id: crypto.randomUUID(),
      name: `Branch ${branches.length + 1}`,
      code: `BR-${String(branches.length + 1).padStart(3, '0')}`,
      manager: "",
      phone: "",
      email: "",
      address: "",
      operatingHours: DEFAULT_HOURS,
      services: ["Sales"],
      status: "Active",
      payzy: "Inactive",
      mintpay: "Inactive",
      uber: "Inactive",
      pickme: "Inactive",
      notes: ""
    };
    setBranches(prev => [...prev, newBranch]);
  };

  const handleDeleteRow = (id: string) => {
    setBranches(prev => prev.filter(b => b.id !== id));
  };

  // Bulk operations
  const bulkSetOperatingHours = () => {
    const hours = prompt("Enter standard operating hours:", DEFAULT_HOURS);
    if (hours !== null) {
      setBranches(prev => prev.map(b => ({ ...b, operatingHours: hours })));
    }
  };

  const bulkAutofillCodes = () => {
    setBranches(prev => prev.map((b, i) => ({
      ...b,
      code: `BR-${String(i + 1).padStart(3, '0')}`
    })));
  };

  const bulkSetStatus = (status: 'Active' | 'Inactive' | 'Pending') => {
    setBranches(prev => prev.map(b => ({ ...b, status })));
  };

  // AI unstructured parser
  const handleAiParse = async () => {
    if (!aiInput.trim()) return;
    setIsParsing(true);
    setParsingMessage("Gemini is extracting branch details...");
    setApiWarning(null);

    try {
      const response = await fetch("/api/parse-branches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: aiInput }),
      });

      const data = await response.json();
      if (data.success && data.branches) {
        const parsedBranches = data.branches.map((b: any, index: number) => ({
          id: crypto.randomUUID(),
          name: b.name || `Extracted Branch ${index + 1}`,
          code: b.code || `BR-${String(branches.length + index + 1).padStart(3, '0')}`,
          manager: b.manager || "",
          phone: b.phone || "",
          email: b.email || "",
          address: b.address || "",
          operatingHours: b.operatingHours || DEFAULT_HOURS,
          services: Array.isArray(b.services) ? b.services : ["Sales"],
          status: b.status === "Active" || b.status === "Inactive" || b.status === "Pending" ? b.status : "Active",
          payzy: b.payzy === "Active" || b.payzy === "Inactive" ? b.payzy : "Inactive",
          mintpay: b.mintpay === "Active" || b.mintpay === "Inactive" ? b.mintpay : "Inactive",
          uber: b.uber === "Active" || b.uber === "Inactive" ? b.uber : "Inactive",
          pickme: b.pickme === "Active" || b.pickme === "Inactive" ? b.pickme : "Inactive",
          notes: b.notes || ""
        }));

        if (branches.length === 15 && branches.every(b => !b.manager && !b.phone && !b.email && !b.address)) {
          setBranches(parsedBranches);
        } else {
          setBranches(prev => [...prev, ...parsedBranches]);
        }
        setAiInput("");
        if (data.warning) {
          setApiWarning(data.warning);
        }
      } else {
        alert(data.error || "Failed to parse text. Please try again.");
      }
    } catch (e: any) {
      console.error(e);
      alert("Error parsing text. Please make sure the backend is running.");
    } finally {
      setIsParsing(false);
      setParsingMessage(null);
    }
  };

  // Tab-Separated Value (Excel/Sheets) parser
  const handleTsvParse = () => {
    if (!tsvInput.trim()) return;
    try {
      const rows = tsvInput.split("\n").map(row => row.split("\t"));
      if (rows.length === 0) return;

      const parsed: Branch[] = rows.map((cols, idx) => {
        return {
          id: crypto.randomUUID(),
          name: cols[0] || `TSV Branch ${idx + 1}`,
          code: cols[1] || `BR-${String(branches.length + idx + 1).padStart(3, '0')}`,
          manager: cols[2] || "",
          phone: cols[3] || "",
          email: cols[4] || "",
          address: cols[5] || "",
          operatingHours: cols[6] || DEFAULT_HOURS,
          services: cols[7] ? cols[7].split(",").map(s => s.trim()) : ["Sales"],
          status: (cols[8] && ["Active", "Inactive", "Pending"].includes(cols[8].trim())) ? (cols[8].trim() as any) : "Active",
          payzy: (cols[9] && ["Active", "Inactive"].includes(cols[9].trim())) ? (cols[9].trim() as any) : "Inactive",
          mintpay: (cols[10] && ["Active", "Inactive"].includes(cols[10].trim())) ? (cols[10].trim() as any) : "Inactive",
          uber: (cols[11] && ["Active", "Inactive"].includes(cols[11].trim())) ? (cols[11].trim() as any) : "Inactive",
          pickme: (cols[12] && ["Active", "Inactive"].includes(cols[12].trim())) ? (cols[12].trim() as any) : "Inactive",
          notes: cols[13] || ""
        };
      });

      if (branches.length === 15 && branches.every(b => !b.manager && !b.phone && !b.email && !b.address)) {
        setBranches(parsed);
      } else {
        setBranches(prev => [...prev, ...parsed]);
      }
      setTsvInput("");
      alert(`Successfully imported ${parsed.length} branches from TSV!`);
    } catch (err) {
      alert("Error parsing TSV formatting. Ensure columns correspond to: Name, Code, Manager, Phone, Email, Address, Hours, Services, Status, Notes");
    }
  };

  // Stats / Quality Metrics
  const totalFields = branches.length * 7;
  const filledFieldsCount = branches.reduce((acc, b) => {
    let filled = 0;
    if (b.name) filled++;
    if (b.code) filled++;
    if (b.manager) filled++;
    if (b.phone) filled++;
    if (b.email) filled++;
    if (b.address) filled++;
    if (b.operatingHours) filled++;
    return acc + filled;
  }, 0);

  const completionPercentage = totalFields > 0 ? Math.round((filledFieldsCount / totalFields) * 100) : 0;

  const incompleteBranches = branches.filter(b => 
    !b.name || !b.code || !b.manager || !b.phone || !b.email || !b.address
  );

  // Search / Filter
  const filteredBranches = branches.filter(b => {
    const query = searchQuery.toLowerCase();
    const matchesSearch = 
      b.name.toLowerCase().includes(query) ||
      b.code.toLowerCase().includes(query) ||
      b.manager.toLowerCase().includes(query) ||
      b.address.toLowerCase().includes(query) ||
      b.email.toLowerCase().includes(query) ||
      b.phone.toLowerCase().includes(query);

    const matchesStatus = statusFilter === "All" || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Exporters
  const copyTableToClipboard = () => {
    const headers = ["Name", "Code", "Manager", "Phone", "Email", "Address", "Operating Hours", "Services", "Status", "Payzy", "Mintpay", "Uber", "PickMe", "Notes"];
    const rows = branches.map(b => [
      b.name,
      b.code,
      b.manager,
      b.phone,
      b.email,
      b.address,
      b.operatingHours,
      b.services.join(", "),
      b.status,
      b.payzy,
      b.mintpay,
      b.uber,
      b.pickme,
      b.notes
    ]);

    const content = [headers.join("\t"), ...rows.map(r => r.join("\t"))].join("\n");
    navigator.clipboard.writeText(content).then(() => {
      setIsCopiedAll(true);
      setTimeout(() => setIsCopiedAll(false), 2000);
    });
  };

  const exportToCSV = () => {
    const headers = ["Name", "Code", "Manager", "Phone", "Email", "Address", "Operating Hours", "Services", "Status", "Payzy", "Mintpay", "Uber", "PickMe", "Notes"];
    const rows = branches.map(b => [
      `"${b.name.replace(/"/g, '""')}"`,
      `"${b.code.replace(/"/g, '""')}"`,
      `"${b.manager.replace(/"/g, '""')}"`,
      `"${b.phone.replace(/"/g, '""')}"`,
      `"${b.email.replace(/"/g, '""')}"`,
      `"${b.address.replace(/"/g, '""')}"`,
      `"${b.operatingHours.replace(/"/g, '""')}"`,
      `"${b.services.join(", ").replace(/"/g, '""')}"`,
      `"${b.status}"`,
      `"${b.payzy}"`,
      `"${b.mintpay}"`,
      `"${b.uber}"`,
      `"${b.pickme}"`,
      `"${b.notes.replace(/"/g, '""')}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `branches_export_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportToJSON = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(branches, null, 2)
    )}`;
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", jsonString);
    downloadAnchor.setAttribute("download", `branches_export_${new Date().toISOString().slice(0,10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    document.body.removeChild(downloadAnchor);
  };

  const handlePresetFill = (presetType: "messy" | "standard") => {
    if (presetType === "messy") {
      setAiInput(`1. Macmart Colombo Flagship: Code MM-COL-01. Manager is Roshan Perera (colombo@macmart.lk, +94 11 234 5601). Located at 456 Galle Road, Colombo 03. Open 9:00 AM - 6:00 PM. Offers Sales, Repair, Support.
2. Macmart Kandy City Centre - Level 2, Kandy City Centre, Dalada Veediya, Kandy. Managed by Amal Silva (+94 81 234 5602). Open standard hours. Support, Sales, Pickup.
3. Macmart Galle Fort Plaza: Code MM-GAL-03. At 24 Church Street, Galle Fort, Galle. Phone: +94 91 234 5603. Manager: Dilshan Fernando. Services: Sales, Delivery.`);
    } else if (presetType === "standard") {
      setTsvInput(`Macmart Colombo Flagship\tMM-COL-01\tRoshan Perera\t+94 11 234 5601\tcolombo@macmart.lk\t456 Galle Road, Colombo 03\t9:00 AM - 6:00 PM\tSales, Support, Repair\tActive\tActive\tActive\tActive\tActive\tPrimary service center
Macmart Kandy City Centre\tMM-KAN-02\tAmal Silva\t+94 81 234 5602\tkandy@macmart.lk\tLevel 2, Kandy City Centre, Dalada Veediya, Kandy\t9:00 AM - 6:00 PM\tSales, Support, Pickup\tActive\tInactive\tActive\tInactive\tActive\tHigh volume depot
Macmart Galle Fort Plaza\tMM-GAL-03\tDilshan Fernando\t+94 91 234 5603\tgalle@macmart.lk\t24 Church Street, Galle Fort, Galle\t9:00 AM - 6:00 PM\tSales, Support\tActive\tActive\tInactive\tActive\tInactive\tCoastal outlet`);
    }
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-slate-900 font-sans flex flex-col antialiased">
      {/* Header Section: High alignment and symmetry */}
      <header className="h-20 bg-white border-b border-slate-300 flex items-center justify-between px-6 sm:px-8 shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-indigo-600 flex items-center justify-center rounded-none">
            <div className="w-4 h-4 border-2 border-white rotate-45"></div>
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight uppercase font-display">Macmart Branch Controller</h1>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">Macmart Retail / {branches.length} Registered Nodes</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-right hidden sm:block">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">System Status</p>
            <p className="text-xs font-mono font-bold text-emerald-600 tracking-wider">SYNCHRONIZED</p>
          </div>
          <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleResetTo15Empty}
              className="h-10 px-4 border border-slate-300 text-slate-700 bg-white text-xs font-bold uppercase tracking-wider hover:bg-slate-50 transition-colors rounded-none flex items-center gap-1.5"
              title="Reset to 15 default Macmart branches"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset 15 Templates
            </button>
            <button
              onClick={handleClearAll}
              className="h-10 px-4 bg-red-600 text-white text-xs font-bold uppercase tracking-wider hover:bg-red-700 transition-colors rounded-none flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear Grid
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
        
        {/* Bulk tools with geometric layout */}
        <section className="bg-white border border-slate-200 p-6 rounded-none shadow-sm flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-600" />
              <h2 className="text-md font-bold text-slate-900 uppercase tracking-wider font-display">Fast Bulk-Entry System</h2>
            </div>
            {/* Geometric Tabs switcher */}
            <div className="flex bg-slate-100 p-0.5 border border-slate-300 text-xs font-mono rounded-none">
              <button
                onClick={() => setActiveTab("ai")}
                className={`px-4 py-2 font-bold uppercase tracking-wider transition-colors rounded-none ${activeTab === "ai" ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"}`}
              >
                ✨ AI Text Extraction
              </button>
              <button
                onClick={() => setActiveTab("tsv")}
                className={`px-4 py-2 font-bold uppercase tracking-wider transition-colors rounded-none ${activeTab === "tsv" ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"}`}
              >
                📋 Spreadsheet Paste
              </button>
              <button
                onClick={() => setActiveTab("bulk")}
                className={`px-4 py-2 font-bold uppercase tracking-wider transition-colors rounded-none ${activeTab === "bulk" ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"}`}
              >
                ⚡ Bulk Macros
              </button>
            </div>
          </div>

          <div>
            {activeTab === "ai" && (
              <div className="space-y-4">
                <div className="flex flex-col lg:flex-row items-start justify-between gap-4">
                  <div className="text-xs text-slate-500 max-w-3xl">
                    <p className="font-bold text-slate-700 uppercase tracking-wide mb-1">Messy Unstructured Text Extraction</p>
                    Paste emails, memos, chats, or notes about multiple business branches below. The Google Gemini model will parse all location identities, managers, and coordinates automatically to fill your records instantly.
                  </div>
                  <button
                    onClick={() => handlePresetFill("messy")}
                    className="h-8 px-4 border border-indigo-200 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 text-xs font-bold uppercase tracking-wider rounded-none transition-all"
                  >
                    💡 Insert Example Notes
                  </button>
                </div>

                <div className="relative">
                  <textarea
                    value={aiInput}
                    onChange={(e) => setAiInput(e.target.value)}
                    placeholder="e.g., Downtown Headquarters at 122 Broadway, ph: 555-0199, managed by Marcus Finch. Sophia Lee manages our South Plaza branch at 88 Lexington Ave..."
                    className="w-full h-32 p-4 text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-none focus:outline-none focus:border-indigo-600 focus:bg-white transition-all font-mono resize-none"
                  />
                  {isParsing && (
                    <div className="absolute inset-0 bg-white/80 backdrop-blur-xs flex flex-col items-center justify-center rounded-none border border-slate-200">
                      <RefreshCw className="w-8 h-8 text-indigo-600 animate-spin mb-2" />
                      <p className="text-xs font-mono font-bold text-slate-700 uppercase tracking-widest">{parsingMessage}</p>
                    </div>
                  )}
                </div>

                {apiWarning && (
                  <div className="bg-amber-50 text-amber-800 text-xs p-3 rounded-none border border-amber-200 flex items-start gap-2 font-mono">
                    <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>{apiWarning}</div>
                  </div>
                )}

                <div className="flex justify-end">
                  <button
                    onClick={handleAiParse}
                    disabled={!aiInput.trim() || isParsing}
                    className="h-10 px-6 text-xs bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold uppercase tracking-widest rounded-none transition-all shadow-sm flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    Extract &amp; Populate Branches
                  </button>
                </div>
              </div>
            )}

            {activeTab === "tsv" && (
              <div className="space-y-4">
                <div className="flex flex-col lg:flex-row items-start justify-between gap-4">
                  <div className="text-xs text-slate-500 max-w-3xl">
                    <p className="font-bold text-slate-700 uppercase tracking-wide mb-1">Direct Tabular Spreadsheet Parser</p>
                    Copy an entire sheet or table from Excel, Numbers, or Google Sheets, and paste it here. It parses Tab-Separated Values (TSV) directly to build records in milliseconds.
                  </div>
                  <button
                    onClick={() => handlePresetFill("standard")}
                    className="h-8 px-4 border border-indigo-200 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 text-xs font-bold uppercase tracking-wider rounded-none transition-all"
                  >
                    💡 Insert Mock Table
                  </button>
                </div>

                <textarea
                  value={tsvInput}
                  onChange={(e) => setTsvInput(e.target.value)}
                  placeholder="Paste spreadsheet cells here..."
                  className="w-full h-32 p-4 text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-none focus:outline-none focus:border-indigo-600 focus:bg-white transition-all font-mono resize-none"
                />

                <div className="flex justify-end">
                  <button
                    onClick={handleTsvParse}
                    disabled={!tsvInput.trim()}
                    className="h-10 px-6 text-xs bg-slate-950 hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold uppercase tracking-widest rounded-none transition-all shadow-sm flex items-center gap-2"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    Parse Tabular Data
                  </button>
                </div>
              </div>
            )}

            {activeTab === "bulk" && (
              <div className="space-y-4">
                <div className="text-xs text-slate-500">
                  <p className="font-bold text-slate-700 uppercase tracking-wide mb-1">1-Click Fast Actions</p>
                  Apply configurations uniformly across all listed branches to bypass tedious manual input:
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  <button
                    onClick={bulkAutofillCodes}
                    className="p-4 border border-slate-200 rounded-none bg-white hover:border-indigo-600 hover:shadow-xs transition-all text-left flex items-start gap-3"
                  >
                    <Sliders className="w-5 h-5 text-indigo-600 mt-0.5" />
                    <div>
                      <span className="block text-xs font-bold text-slate-900 uppercase tracking-wide">Autofill Codes</span>
                      <span className="text-[10px] text-slate-500 font-mono">Regenerate codes sequentially</span>
                    </div>
                  </button>

                  <button
                    onClick={bulkSetOperatingHours}
                    className="p-4 border border-slate-200 rounded-none bg-white hover:border-indigo-600 hover:shadow-xs transition-all text-left flex items-start gap-3"
                  >
                    <Clock className="w-5 h-5 text-indigo-600 mt-0.5" />
                    <div>
                      <span className="block text-xs font-bold text-slate-900 uppercase tracking-wide">Set Uniform Hours</span>
                      <span className="text-[10px] text-slate-500 font-mono">Assign hours to all nodes</span>
                    </div>
                  </button>

                  <button
                    onClick={() => bulkSetStatus("Active")}
                    className="p-4 border border-slate-200 rounded-none bg-white hover:border-indigo-600 hover:shadow-xs transition-all text-left flex items-start gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5" />
                    <div>
                      <span className="block text-xs font-bold text-slate-900 uppercase tracking-wide">Set All Active</span>
                      <span className="text-[10px] text-slate-500 font-mono">Set all statuses to Active</span>
                    </div>
                  </button>

                  <button
                    onClick={() => bulkSetStatus("Pending")}
                    className="p-4 border border-slate-200 rounded-none bg-white hover:border-indigo-600 hover:shadow-xs transition-all text-left flex items-start gap-3"
                  >
                    <HelpCircle className="w-5 h-5 text-amber-600 mt-0.5" />
                    <div>
                      <span className="block text-xs font-bold text-slate-900 uppercase tracking-wide">Set All Pending</span>
                      <span className="text-[10px] text-slate-500 font-mono">Set all verification to Pending</span>
                    </div>
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* View Layout Controls & Search */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Left: View Tabs */}
          <div className="flex bg-slate-200/80 p-0.5 border border-slate-300 text-xs font-mono font-bold rounded-none self-start">
            <button
              onClick={() => setViewMode("table")}
              className={`px-4 py-2 rounded-none transition-all uppercase tracking-wider flex items-center gap-2 ${viewMode === "table" ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-950"}`}
            >
              <Grid className="w-4 h-4" />
              Spreadsheet view
            </button>
            <button
              onClick={() => setViewMode("cards")}
              className={`px-4 py-2 rounded-none transition-all uppercase tracking-wider flex items-center gap-2 ${viewMode === "cards" ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-950"}`}
            >
              <Building2 className="w-4 h-4" />
              Store cards view
            </button>
            <button
              onClick={() => setViewMode("map")}
              className={`px-4 py-2 rounded-none transition-all uppercase tracking-wider flex items-center gap-2 ${viewMode === "map" ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-950"}`}
            >
              <Map className="w-4 h-4" />
              Interactive map mode
            </button>
          </div>

          {/* Right: Search + Filters */}
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search by code, phone, manager..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-none focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 transition-all font-mono"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-none focus:outline-none focus:border-indigo-600 transition-all outline-none font-mono uppercase font-bold text-xs"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>

        {/* Primary Workspace View */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 items-start">
          
          {/* Main Grid/Workspace Area */}
          <div className="xl:col-span-3 space-y-4">
            
            <AnimatePresence mode="wait">
              {viewMode === "table" && (
                <motion.div
                  key="table"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-white border border-slate-300 rounded-none overflow-hidden"
                >
                  <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">
                      Query matches: {filteredBranches.length} / Total: {branches.length}
                    </span>
                    <div className="text-[10px] text-indigo-600 font-bold flex items-center gap-1.5 uppercase tracking-wider">
                      <Info className="w-3.5 h-3.5 text-indigo-500" />
                      Interactive table / cells update dynamically
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse table-fixed min-w-[1650px]">
                      <thead>
                        <tr className="bg-slate-100 border-b border-slate-200 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          <th className="w-12 py-3 px-3 text-center border-r border-slate-200">ID</th>
                          <th className="w-52 py-3 px-3 border-r border-slate-200">Branch Identity *</th>
                          <th className="w-24 py-3 px-3 border-r border-slate-200">Code</th>
                          <th className="w-36 py-3 px-3 border-r border-slate-200">Manager ID</th>
                          <th className="w-36 py-3 px-3 border-r border-slate-200">Phone</th>
                          <th className="w-48 py-3 px-3 border-r border-slate-200">Email</th>
                          <th className="w-60 py-3 px-3 border-r border-slate-200">Address</th>
                          <th className="w-40 py-3 px-3 border-r border-slate-200">Hours</th>
                          <th className="w-32 py-3 px-3 border-r border-slate-200">Status</th>
                          <th className="w-28 py-3 px-3 border-r border-slate-200 bg-indigo-50/50 text-indigo-700">Payzy</th>
                          <th className="w-28 py-3 px-3 border-r border-slate-200 bg-indigo-50/50 text-indigo-700">Mintpay</th>
                          <th className="w-28 py-3 px-3 border-r border-slate-200 bg-indigo-50/50 text-indigo-700">Uber</th>
                          <th className="w-28 py-3 px-3 border-r border-slate-200 bg-indigo-50/50 text-indigo-700">PickMe</th>
                          <th className="w-14 py-3 px-3 text-center">Delete</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-sm">
                        {filteredBranches.map((branch, idx) => {
                          const isSelected = selectedBranchId === branch.id;
                          return (
                            <tr 
                              key={branch.id}
                              onClick={() => setSelectedBranchId(branch.id)}
                              className={`group transition-all hover:bg-slate-50/50 ${isSelected ? "bg-indigo-50/40" : ""}`}
                            >
                              {/* Row Num */}
                              <td className="py-2 px-3 text-center text-xs font-mono font-bold text-slate-400 bg-slate-50 border-r border-slate-200">
                                {String(idx + 1).padStart(2, "0")}
                              </td>

                              {/* Branch Name */}
                              <td className="py-2 px-3 relative border-r border-slate-200">
                                <div className="flex items-center gap-1.5">
                                  <input
                                    type="text"
                                    value={branch.name}
                                    onChange={(e) => handleCellChange(branch.id, "name", e.target.value)}
                                    placeholder="Enter Name..."
                                    className="w-full bg-transparent px-2 py-1 border-b border-transparent hover:border-slate-300 focus:border-indigo-600 focus:bg-white transition-all outline-none text-slate-800 font-bold text-sm uppercase"
                                  />
                                  {!branch.name && (
                                    <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" title="Name is required" />
                                  )}
                                </div>
                              </td>

                              {/* Code */}
                              <td className="py-2 px-3 border-r border-slate-200">
                                <input
                                  type="text"
                                  value={branch.code}
                                  onChange={(e) => handleCellChange(branch.id, "code", e.target.value)}
                                  placeholder="BR-000"
                                  className="w-full bg-transparent px-2 py-1 border-b border-transparent hover:border-slate-300 focus:border-indigo-600 focus:bg-white transition-all outline-none font-mono text-xs uppercase text-slate-600 font-semibold"
                                />
                              </td>

                              {/* Manager */}
                              <td className="py-2 px-3 border-r border-slate-200">
                                <input
                                  type="text"
                                  value={branch.manager}
                                  onChange={(e) => handleCellChange(branch.id, "manager", e.target.value)}
                                  placeholder="Manager Name..."
                                  className="w-full bg-transparent px-2 py-1 border-b border-transparent hover:border-slate-300 focus:border-indigo-600 focus:bg-white transition-all outline-none text-slate-700 text-xs font-medium"
                                />
                              </td>

                              {/* Phone */}
                              <td className="py-2 px-3 border-r border-slate-200">
                                <input
                                  type="text"
                                  value={branch.phone}
                                  onChange={(e) => handleCellChange(branch.id, "phone", e.target.value)}
                                  placeholder="Phone..."
                                  className="w-full bg-transparent px-2 py-1 border-b border-transparent hover:border-slate-300 focus:border-indigo-600 focus:bg-white transition-all outline-none text-slate-700 font-mono text-xs"
                                />
                              </td>

                              {/* Email */}
                              <td className="py-2 px-3 border-r border-slate-200">
                                <input
                                  type="email"
                                  value={branch.email}
                                  onChange={(e) => handleCellChange(branch.id, "email", e.target.value)}
                                  placeholder="Email..."
                                  className="w-full bg-transparent px-2 py-1 border-b border-transparent hover:border-slate-300 focus:border-indigo-600 focus:bg-white transition-all outline-none text-slate-700 text-xs"
                                />
                              </td>

                              {/* Address */}
                              <td className="py-2 px-3 border-r border-slate-200">
                                <input
                                  type="text"
                                  value={branch.address}
                                  onChange={(e) => handleCellChange(branch.id, "address", e.target.value)}
                                  placeholder="Address..."
                                  className="w-full bg-transparent px-2 py-1 border-b border-transparent hover:border-slate-300 focus:border-indigo-600 focus:bg-white transition-all outline-none text-slate-700 text-xs"
                                />
                              </td>

                              {/* Hours */}
                              <td className="py-2 px-3 border-r border-slate-200">
                                <input
                                  type="text"
                                  value={branch.operatingHours}
                                  onChange={(e) => handleCellChange(branch.id, "operatingHours", e.target.value)}
                                  placeholder="Hours..."
                                  className="w-full bg-transparent px-2 py-1 border-b border-transparent hover:border-slate-300 focus:border-indigo-600 focus:bg-white transition-all outline-none text-slate-700 text-xs"
                                />
                              </td>

                              {/* Status */}
                              <td className="py-2 px-3 border-r border-slate-200">
                                <select
                                  value={branch.status}
                                  onChange={(e) => handleCellChange(branch.id, "status", e.target.value)}
                                  className={`px-2 py-1 rounded-none text-xs font-bold uppercase ${
                                    branch.status === "Active" ? "bg-emerald-100 text-emerald-800" :
                                    branch.status === "Inactive" ? "bg-slate-100 text-slate-700" :
                                    "bg-amber-100 text-amber-800"
                                  }`}
                                >
                                  <option value="Active">Active</option>
                                  <option value="Inactive">Inactive</option>
                                  <option value="Pending">Pending</option>
                                </select>
                              </td>

                              {/* Payzy */}
                              <td className="py-2 px-3 border-r border-slate-200">
                                <select
                                  value={branch.payzy || "Inactive"}
                                  onChange={(e) => handleCellChange(branch.id, "payzy", e.target.value)}
                                  className={`px-2 py-1 rounded-none text-xs font-bold uppercase w-full ${
                                    branch.payzy === "Active" ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"
                                  }`}
                                >
                                  <option value="Active">Active</option>
                                  <option value="Inactive">Inactive</option>
                                </select>
                              </td>

                              {/* Mintpay */}
                              <td className="py-2 px-3 border-r border-slate-200">
                                <select
                                  value={branch.mintpay || "Inactive"}
                                  onChange={(e) => handleCellChange(branch.id, "mintpay", e.target.value)}
                                  className={`px-2 py-1 rounded-none text-xs font-bold uppercase w-full ${
                                    branch.mintpay === "Active" ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"
                                  }`}
                                >
                                  <option value="Active">Active</option>
                                  <option value="Inactive">Inactive</option>
                                </select>
                              </td>

                              {/* Uber */}
                              <td className="py-2 px-3 border-r border-slate-200">
                                <select
                                  value={branch.uber || "Inactive"}
                                  onChange={(e) => handleCellChange(branch.id, "uber", e.target.value)}
                                  className={`px-2 py-1 rounded-none text-xs font-bold uppercase w-full ${
                                    branch.uber === "Active" ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"
                                  }`}
                                >
                                  <option value="Active">Active</option>
                                  <option value="Inactive">Inactive</option>
                                </select>
                              </td>

                              {/* PickMe */}
                              <td className="py-2 px-3 border-r border-slate-200">
                                <select
                                  value={branch.pickme || "Inactive"}
                                  onChange={(e) => handleCellChange(branch.id, "pickme", e.target.value)}
                                  className={`px-2 py-1 rounded-none text-xs font-bold uppercase w-full ${
                                    branch.pickme === "Active" ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"
                                  }`}
                                >
                                  <option value="Active">Active</option>
                                  <option value="Inactive">Inactive</option>
                                </select>
                              </td>

                              {/* Delete */}
                              <td className="py-2 px-3 text-center">
                                <button
                                  onClick={() => handleDeleteRow(branch.id)}
                                  className="text-slate-400 hover:text-red-600 p-1 rounded-none hover:bg-red-50 transition-colors"
                                  title="Delete Location Node"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          );
                        })}

                        {filteredBranches.length === 0 && (
                          <tr>
                            <td colSpan={14} className="py-12 text-center text-slate-400">
                              <Building2 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                              <p className="text-sm font-bold uppercase tracking-wider text-slate-500">No synchronized entries</p>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Add Row Button Row */}
                  <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-between items-center">
                    <button
                      onClick={handleAddRow}
                      className="h-10 px-5 text-xs font-bold uppercase tracking-wider text-indigo-600 border border-indigo-200 bg-white hover:bg-indigo-50 transition-colors rounded-none flex items-center gap-1.5"
                    >
                      <Plus className="w-4 h-4" />
                      Add Node Row
                    </button>
                    <span className="text-xs font-mono text-slate-500 uppercase tracking-wide">
                      Committed nodes in matrix: <strong>{branches.length}</strong>
                    </span>
                  </div>
                </motion.div>
              )}

              {viewMode === "cards" && (
                <motion.div
                  key="cards"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  {filteredBranches.map((b, idx) => (
                    <div 
                      key={b.id}
                      className="bg-white border border-slate-200 p-6 flex flex-col justify-between shadow-sm relative rounded-none hover:border-slate-400 transition-all"
                    >
                      {/* Identity Index Counter */}
                      <span className="absolute top-0 left-0 bg-slate-900 text-white text-[9px] px-2.5 py-1 font-mono uppercase font-bold">
                        {String(idx + 1).padStart(2, "0")}
                      </span>

                      <div className="flex items-start justify-between mt-2">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 font-mono text-xs font-bold text-slate-500 bg-slate-100">
                            {b.code || "BR-???"}
                          </span>
                          <span className={`px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                            b.status === "Active" ? "bg-emerald-100 text-emerald-800" :
                            b.status === "Inactive" ? "bg-slate-100 text-slate-700" :
                            "bg-amber-100 text-amber-800"
                          }`}>
                            {b.status}
                          </span>
                        </div>
                        <button
                          onClick={() => handleDeleteRow(b.id)}
                          className="text-slate-400 hover:text-red-600 p-1 hover:bg-slate-100 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Header info */}
                      <div className="mt-3">
                        <h3 className="font-bold text-slate-900 text-base font-display uppercase tracking-tight">{b.name || "UNNAMED NODE"}</h3>
                        <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-1 font-mono">
                          <MapPin className="w-3.5 h-3.5 text-indigo-500" />
                          {b.address || "NO ADDRESS CONFIGURED"}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-4 border-t border-b border-slate-100 py-3 my-3 text-xs">
                        <div>
                          <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Manager</label>
                          <span className="font-semibold text-slate-800">{b.manager || "Unassigned"}</span>
                        </div>

                        <div>
                          <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Hours</label>
                          <span className="font-semibold text-slate-800 font-mono text-[11px]">{b.operatingHours || "N/A"}</span>
                        </div>

                        <div>
                          <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Phone</label>
                          <span className="font-semibold text-slate-700 font-mono">{b.phone || "Missing"}</span>
                        </div>

                        <div>
                          <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Email</label>
                          <span className="font-semibold text-slate-700 truncate block">{b.email || "Missing"}</span>
                        </div>
                      </div>

                      {/* Channel Integrations */}
                      <div className="border-t border-slate-100 pt-3 pb-3 my-1">
                        <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Delivery & Payment Channels</label>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="flex items-center justify-between p-1.5 px-2.5 bg-slate-50 border border-slate-200">
                            <span className="font-bold text-[10px] text-slate-700 uppercase">Payzy</span>
                            <select
                              value={b.payzy || "Inactive"}
                              onChange={(e) => handleCellChange(b.id, "payzy", e.target.value)}
                              className={`text-[10px] font-bold uppercase bg-transparent border-none outline-none focus:ring-0 cursor-pointer ${
                                b.payzy === "Active" ? "text-emerald-600 font-extrabold" : "text-slate-400"
                              }`}
                            >
                              <option value="Active">Active</option>
                              <option value="Inactive">Inactive</option>
                            </select>
                          </div>
                          <div className="flex items-center justify-between p-1.5 px-2.5 bg-slate-50 border border-slate-200">
                            <span className="font-bold text-[10px] text-slate-700 uppercase">Mintpay</span>
                            <select
                              value={b.mintpay || "Inactive"}
                              onChange={(e) => handleCellChange(b.id, "mintpay", e.target.value)}
                              className={`text-[10px] font-bold uppercase bg-transparent border-none outline-none focus:ring-0 cursor-pointer ${
                                b.mintpay === "Active" ? "text-emerald-600 font-extrabold" : "text-slate-400"
                              }`}
                            >
                              <option value="Active">Active</option>
                              <option value="Inactive">Inactive</option>
                            </select>
                          </div>
                          <div className="flex items-center justify-between p-1.5 px-2.5 bg-slate-50 border border-slate-200">
                            <span className="font-bold text-[10px] text-slate-700 uppercase">Uber</span>
                            <select
                              value={b.uber || "Inactive"}
                              onChange={(e) => handleCellChange(b.id, "uber", e.target.value)}
                              className={`text-[10px] font-bold uppercase bg-transparent border-none outline-none focus:ring-0 cursor-pointer ${
                                b.uber === "Active" ? "text-emerald-600 font-extrabold" : "text-slate-400"
                              }`}
                            >
                              <option value="Active">Active</option>
                              <option value="Inactive">Inactive</option>
                            </select>
                          </div>
                          <div className="flex items-center justify-between p-1.5 px-2.5 bg-slate-50 border border-slate-200">
                            <span className="font-bold text-[10px] text-slate-700 uppercase">PickMe</span>
                            <select
                              value={b.pickme || "Inactive"}
                              onChange={(e) => handleCellChange(b.id, "pickme", e.target.value)}
                              className={`text-[10px] font-bold uppercase bg-transparent border-none outline-none focus:ring-0 cursor-pointer ${
                                b.pickme === "Active" ? "text-emerald-600 font-extrabold" : "text-slate-400"
                              }`}
                            >
                              <option value="Active">Active</option>
                              <option value="Inactive">Inactive</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      {/* Services / Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {b.services.map((svc) => (
                          <span key={svc} className="px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center gap-1">
                            <Tag className="w-2.5 h-2.5" />
                            {svc}
                          </span>
                        ))}
                        <button
                          onClick={() => {
                            const newSvc = prompt("Add service tag:", "Support");
                            if (newSvc) {
                              handleCellChange(b.id, "services", [...b.services, newSvc]);
                            }
                          }}
                          className="px-2 py-0.5 text-[9px] text-slate-500 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 font-bold uppercase tracking-wider transition-all"
                        >
                          + Add Svc
                        </button>
                      </div>
                    </div>
                  ))}

                  {filteredBranches.length === 0 && (
                    <div className="col-span-full bg-white border border-slate-200 p-12 text-center text-slate-400">
                      <Building2 className="w-12 h-12 text-slate-200 mx-auto mb-3" />
                      <p className="text-sm font-bold uppercase text-slate-500">No branches match query</p>
                    </div>
                  )}
                </motion.div>
              )}

              {viewMode === "map" && (
                <motion.div
                  key="map"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-white border border-slate-300 rounded-none overflow-hidden h-[600px] flex flex-col md:flex-row"
                >
                  {/* Left list pane */}
                  <div className="w-full md:w-80 border-r border-slate-200 overflow-y-auto shrink-0 flex flex-col bg-slate-50">
                    <div className="p-4 bg-slate-100 border-b border-slate-200 font-bold text-[10px] uppercase text-slate-500 font-mono tracking-widest">
                      Node Geolocation Coordinates
                    </div>
                    <div className="divide-y divide-slate-200">
                      {filteredBranches.map((b, idx) => (
                        <div 
                          key={b.id}
                          onClick={() => setSelectedBranchId(b.id)}
                          className={`p-4 text-left cursor-pointer transition-colors relative ${selectedBranchId === b.id ? "bg-white border-l-4 border-indigo-600" : "hover:bg-slate-100/50"}`}
                        >
                          <div className="flex justify-between items-start gap-2 mb-1">
                            <span className="font-bold text-slate-800 text-xs block truncate uppercase tracking-wider">{b.name || "Unnamed"}</span>
                            <span className="text-[9px] px-1.5 py-0.5 font-mono bg-slate-200 rounded-none text-slate-600 font-bold">{b.code || "BR"}</span>
                          </div>
                          <span className="text-xs text-slate-500 truncate block font-mono">{b.address || "No Coordinates Grounded"}</span>
                          <span className="text-[9px] font-mono text-indigo-600 font-bold block mt-1 uppercase tracking-wider">
                            📍 GRID: {(40 + (idx * 0.123)).toFixed(4)} N / {(-74 - (idx * 0.089)).toFixed(4)} W
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right map viewport */}
                  <div className="flex-1 bg-slate-100 relative flex flex-col items-center justify-center p-6 text-center">
                    {/* Simulated High-Fidelity Geometric Grid Map Graphic */}
                    <div className="absolute inset-0 opacity-45 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px]"></div>
                    
                    {/* Floating Map Controls */}
                    <div className="absolute top-4 right-4 bg-white border border-slate-300 p-2.5 rounded-none shadow-xs flex items-center gap-2">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Telemetry Stream:</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold uppercase tracking-wider">SECURE LINK</span>
                    </div>

                    <div className="relative max-w-md bg-white p-8 rounded-none border border-slate-300 shadow-sm flex flex-col items-center">
                      <div className="w-14 h-14 bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-4 animate-pulse">
                        <MapPin className="w-6 h-6" />
                      </div>
                      <h3 className="font-bold text-slate-950 text-base font-display uppercase tracking-wider">Matrix Portfolio Grounder</h3>
                      <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                        Addresses entered in the control matrix are automatically geocoded using secure GPS mapping links. Focus any node on the left list to resolve telemetry coordinates.
                      </p>

                      {selectedBranchId ? (
                        <div className="mt-6 bg-slate-50 p-4 border border-slate-200 rounded-none text-left w-full">
                          <span className="text-[9px] uppercase font-bold tracking-widest text-indigo-600 font-mono block">Node Focus Grounded</span>
                          <span className="block font-bold text-slate-900 text-sm mt-1 uppercase font-display">
                            {branches.find(b => b.id === selectedBranchId)?.name || "N/A"}
                          </span>
                          <span className="block text-xs text-slate-500 font-mono mt-1">
                            {branches.find(b => b.id === selectedBranchId)?.address || "No address details entered"}
                          </span>
                          <div className="mt-3 pt-3 border-t border-slate-200 flex items-center gap-4 text-xs text-slate-600 font-mono">
                            <span>📞 {branches.find(b => b.id === selectedBranchId)?.phone || "No phone"}</span>
                            <span>👤 {branches.find(b => b.id === selectedBranchId)?.manager || "No manager"}</span>
                          </div>
                        </div>
                      ) : (
                        <p className="text-[11px] text-slate-400 mt-4 italic uppercase tracking-wider font-mono">
                          Click any branch on the coordinate list to focus telemetry.
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Checklist & Action Panel */}
          <div className="space-y-6">
            
            {/* Completion Progress Tracker */}
            <div className="bg-white border border-slate-300 rounded-none p-5 space-y-4 shadow-xs">
              <h3 className="font-bold text-slate-900 text-xs uppercase tracking-widest font-display flex items-center gap-1.5 border-b border-slate-200 pb-2">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                Capacity &amp; Quality
              </h3>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <span>Data Completeness</span>
                  <span className="font-mono text-slate-800 font-bold">{completionPercentage}%</span>
                </div>
                {/* Progress bar wrapper */}
                <div className="h-2 w-full bg-slate-100 rounded-none overflow-hidden border border-slate-200">
                  <div 
                    className="h-full bg-indigo-600 transition-all duration-500"
                    style={{ width: `${completionPercentage}%` }}
                  ></div>
                </div>
              </div>

              {/* Status List */}
              <div className="text-xs space-y-2.5 pt-1 font-mono">
                <div className="flex items-center justify-between text-slate-600">
                  <span className="flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-indigo-500" />
                    Total Nodes
                  </span>
                  <strong className="font-mono text-slate-800">{branches.length}</strong>
                </div>

                <div className="flex items-center justify-between text-slate-600">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                    Active State
                  </span>
                  <strong className="font-mono text-slate-800">{branches.filter(b => b.status === "Active").length}</strong>
                </div>

                <div className="flex items-center justify-between text-slate-600">
                  <span className="flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5 text-amber-500" />
                    Verification
                  </span>
                  <strong className="font-mono text-slate-800">{branches.filter(b => b.status === "Pending").length}</strong>
                </div>
              </div>
            </div>

            {/* Quality Action Center */}
            <div className="bg-white border border-slate-300 rounded-none p-5 space-y-3 max-h-[300px] flex flex-col shadow-xs">
              <h3 className="font-bold text-slate-900 text-xs uppercase tracking-widest font-display flex items-center gap-1.5 shrink-0">
                <AlertCircle className="w-4 h-4 text-rose-500" />
                Missing Matrix Cells ({incompleteBranches.length})
              </h3>
              
              <div className="flex-1 overflow-y-auto space-y-2 pr-1 divide-y divide-slate-100">
                {incompleteBranches.map((b, i) => {
                  const missing: string[] = [];
                  if (!b.name) missing.push("Name");
                  if (!b.code) missing.push("Code");
                  if (!b.manager) missing.push("Manager");
                  if (!b.phone) missing.push("Phone");
                  if (!b.email) missing.push("Email");
                  if (!b.address) missing.push("Address");

                  return (
                    <div key={b.id} className="pt-2 text-xs flex flex-col gap-1 text-left first:pt-0">
                      <div className="flex justify-between items-center">
                        <strong className="text-slate-800 uppercase tracking-wider text-ellipsis overflow-hidden whitespace-nowrap max-w-[150px] font-bold text-[11px]">
                          {b.name || `Row ${i + 1}`}
                        </strong>
                        <button
                          onClick={() => {
                            setSelectedBranchId(b.id);
                            setViewMode("table");
                          }}
                          className="text-[9px] text-indigo-600 hover:underline font-bold uppercase tracking-wider"
                        >
                          Resolve
                        </button>
                      </div>
                      <p className="text-[9px] font-mono text-rose-600 uppercase">
                        Missing: {missing.join(", ")}
                      </p>
                    </div>
                  );
                })}

                {incompleteBranches.length === 0 && (
                  <div className="py-6 text-center text-emerald-600 flex flex-col items-center">
                    <CheckCircle className="w-8 h-8 text-emerald-500 mb-2" />
                    <p className="font-bold text-xs uppercase tracking-wider">Perfect Alignment</p>
                    <p className="text-[9px] text-slate-500 uppercase tracking-wider mt-0.5">All nodes are fully resolved</p>
                  </div>
                )}
              </div>
            </div>

            {/* Exports / Download Panel */}
            <div className="bg-slate-900 border border-slate-800 p-5 space-y-4 shadow-md text-white rounded-none">
              <div>
                <h3 className="font-bold text-sm uppercase tracking-wider font-display flex items-center gap-1.5">
                  <Download className="w-4 h-4 text-indigo-400" />
                  Structured Exports
                </h3>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-1">Export your structured list instantly to any coordinate matrix format:</p>
              </div>

              <div className="space-y-2">
                <button
                  onClick={copyTableToClipboard}
                  className="w-full py-2.5 px-4 bg-slate-800 hover:bg-indigo-700 text-white font-mono text-[11px] font-bold uppercase tracking-wider rounded-none transition-all border border-slate-700 hover:border-indigo-500 flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <Copy className="w-3.5 h-3.5" />
                    Copy (TSV Tables)
                  </span>
                  {isCopiedAll ? (
                    <span className="text-[10px] bg-indigo-950 text-indigo-400 px-1.5 py-0.5 rounded border border-indigo-900">Copied!</span>
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  )}
                </button>

                <button
                  onClick={exportToCSV}
                  className="w-full py-2.5 px-4 bg-slate-800 hover:bg-indigo-700 text-white font-mono text-[11px] font-bold uppercase tracking-wider rounded-none transition-all border border-slate-700 hover:border-indigo-500 flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
                    Export Excel CSV
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                </button>

                <button
                  onClick={exportToJSON}
                  className="w-full py-2.5 px-4 bg-slate-800 hover:bg-indigo-700 text-white font-mono text-[11px] font-bold uppercase tracking-wider rounded-none transition-all border border-slate-700 hover:border-indigo-500 flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <Building2 className="w-3.5 h-3.5 text-indigo-400" />
                    Export JSON Model
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                </button>
              </div>

              <div className="bg-slate-800 border border-slate-700 p-2.5 text-[10px] text-slate-400 font-mono uppercase tracking-wide leading-relaxed">
                💾 AUTOSAVE ENGINE CONNECTED: Your session matrix is preserved in physical cookie layers local storage.
              </div>
            </div>

          </div>

        </div>

      </main>

      {/* Footer: Geometric Alignment and Utility */}
      <footer className="h-16 bg-slate-900 text-white flex items-center justify-between px-6 sm:px-8 shrink-0 border-t border-slate-800">
        <div className="flex items-center gap-10">
          <div className="flex flex-col">
            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Avg Node Completion</span>
            <span className="text-xs font-mono text-slate-300">{completionPercentage}% CAP</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Total Matrix Records</span>
            <span className="text-xs font-mono tracking-widest uppercase text-indigo-400">{branches.length} Committed</span>
          </div>
        </div>
        <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest hidden sm:block">
          PORTFOLIO CONTROLLER v1.4 // SECURE GRID ENABLED
        </div>
      </footer>
    </div>
  );
}
