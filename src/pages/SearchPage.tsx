import { useState } from "react";
import { Search } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import ReportCard from "@/components/ReportCard";

const SearchPage = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    const { data, error } = await supabase
      .from("bird_reports")
      .select("*")
      .ilike("location_name", `%${query.trim()}%`)
      .order("created_at", { ascending: false });

    if (!error && data) {
      setResults(data);
    }
    setSearched(true);
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto px-6">
      {/* Hero area */}
      <div className="pt-20 pb-12 text-center space-y-4">
        <div className="flex justify-center mb-6">
          {/* Abstract protective rings – nested halos */}
          <div className="relative w-20 h-20 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-2 border-accent/60" />
            <div className="absolute inset-2 rounded-full border-2 border-primary/30" />
            <div className="absolute inset-4 rounded-full border-2 border-primary/50" />
            <div className="absolute inset-6 rounded-full bg-primary/15" />
            <div className="w-4 h-4 rounded-full bg-primary/60" />
          </div>
        </div>
        <h1 className="text-2xl font-semibold text-foreground">
          寻找无禽鸟惊扰的安心之地
        </h1>
        <p className="text-sm text-muted-foreground">
          在这里，搜索安全坐标，或分享你的避雷经验。
        </p>
      </div>

      {/* Search bar */}
      <form onSubmit={handleSearch} className="relative mb-10">
        <div className="flex items-center bg-[hsl(40,30%,96%)] border border-border rounded-xl overflow-hidden shadow-[0_2px_12px_-2px_hsl(var(--primary)/0.10)] focus-within:ring-2 focus-within:ring-ring/30 transition-shadow">
          <Search className="ml-4 w-4 h-4 text-muted-foreground shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="输入目的地，查看该地禽鸟风险..."
            className="flex-1 px-3 py-3.5 bg-transparent text-foreground text-sm placeholder:text-muted-foreground/60 focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-3.5 bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            {loading ? "搜索中…" : "搜索"}
          </button>
        </div>
      </form>

      {/* Results */}
      {searched && (
        <div className="pb-20 space-y-3">
          {results.length > 0 ? (
            results.map((r) => (
              <ReportCard key={r.id} {...r} />
            ))
          ) : (
            <div className="text-center py-16 space-y-3">
              <div className="flex justify-center">
                <div className="w-10 h-10 rounded-full bg-accent/60 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-primary/40" />
                </div>
              </div>
              <p className="text-muted-foreground text-sm">
                暂无该地数据，欢迎你成为首位守护者
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchPage;
