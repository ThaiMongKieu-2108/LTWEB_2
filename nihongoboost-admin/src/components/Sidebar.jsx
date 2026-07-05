import 'react';

export default function Sidebar({ currentTab, setCurrentTab }) {
    const menus = [
        { id: 'topics', label: '主題管理 • Quản lý Chủ đề', icon: '📁' },
        { id: 'vocabularies', label: '単語管理 • Quản lý Từ vựng', icon: '📚' },
        { id: 'kanjis', label: '漢字管理 • Quản lý Chữ Hán', icon: '字' },
        { id: 'grammars', label: '文法管理 • Quản lý Ngữ pháp', icon: '⛩️' },
    ];

    return (
        <div className="w-64 bg-[#1C2D42] text-[#E0E6ED] p-5 space-y-6 flex flex-col h-screen border-r border-[#D3CBB3]">
            <div className="border-b border-[#34495E] pb-4">
                <h1 className="text-xl font-bold tracking-wider text-white flex items-center gap-2">
                    NihongoBoost <span className="text-xs bg-[#E74C3C] text-white px-1.5 py-0.5 rounded-full">管理</span>
                </h1>
                <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest">Admin Dashboard</p>
            </div>

            <nav className="space-y-1 flex-1 text-sm font-medium">
                {menus.map((menu) => (
                    <button
                        key={menu.id}
                        onClick={() => setCurrentTab(menu.id)}
                        className={`w-full flex items-center gap-3 py-3 px-4 rounded text-left transition duration-200 ${currentTab === menu.id
                            ? 'bg-[#2C3E50] text-white border-l-4 border-[#E74C3C] shadow-sm'
                            : 'text-gray-400 hover:bg-[#253548] hover:text-white'
                            }`}
                    >
                        <span>{menu.icon}</span> {menu.label}
                    </button>
                ))}
            </nav>

            <div className="text-[11px] text-gray-500 text-center border-t border-[#34495E] pt-4">
                © 2026 NihongoBoost
            </div>
        </div>
    );
}