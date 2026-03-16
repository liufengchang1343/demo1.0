import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const SIZES = ["小型（如：麻雀、燕子）", "中型（如：鸽子、海鸥）", "大型（如：鸡、孔雀）"] as const;
const DENSITIES = ["极低：落单且少见", "中等：局部小规模聚集", "高危：成群出现且密集"] as const;
const SPACES = ["露天", "半室内", "室内"] as const;

const ReportPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    location_name: "",
    bird_size: "" as string,
    density: "" as string,
    space_type: "" as string,
    notes: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.location_name.trim() || !form.bird_size || !form.density || !form.space_type) {
      toast.error("请填写所有必选项");
      return;
    }

    setLoading(true);
    const { error } = await supabase.from("bird_reports").insert({
      location_name: form.location_name.trim(),
      bird_size: form.bird_size,
      density: form.density,
      space_type: form.space_type,
      notes: form.notes.trim() || null,
    });

    setLoading(false);

    if (error) {
      toast.error("提交失败，请稍后再试");
      return;
    }

    toast.success("感谢分享！你的经验已记录");
    navigate("/");
  };

  const RadioGroup = ({
    label,
    options,
    value,
    onChange,
  }: {
    label: string;
    options: readonly string[];
    value: string;
    onChange: (v: string) => void;
  }) => (
    <fieldset className="space-y-2.5">
      <legend className="text-sm font-medium text-foreground">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
              value === opt
                ? "bg-primary text-primary-foreground border-primary shadow-sm"
                : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </fieldset>
  );

  return (
    <div className="max-w-lg mx-auto px-6 py-12">
      <div className="text-center mb-10 space-y-2">
        <div className="flex justify-center mb-4">
          {/* Abstract protective rings */}
          <div className="relative w-12 h-12 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-2 border-accent/60" />
            <div className="absolute inset-2 rounded-full border-2 border-primary/40" />
            <div className="w-3 h-3 rounded-full bg-primary/50" />
          </div>
        </div>
        <h1 className="text-xl font-semibold text-foreground">分享你的经验</h1>
        <p className="text-sm text-muted-foreground">
          你的分享将帮助更多恐鸟同伴找到安心之地
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Location */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">地点名称</label>
          <input
            type="text"
            value={form.location_name}
            onChange={(e) => setForm({ ...form, location_name: e.target.value })}
            placeholder="如：xx广场、xx餐厅"
            className="w-full px-4 py-3 rounded-xl bg-card border border-border text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow"
          />
        </div>

        <RadioGroup
          label="体型"
          options={SIZES}
          value={form.bird_size}
          onChange={(v) => setForm({ ...form, bird_size: v })}
        />

        <RadioGroup
          label="遇见概率及规模"
          options={DENSITIES}
          value={form.density}
          onChange={(v) => setForm({ ...form, density: v })}
        />

        <RadioGroup
          label="空间类型"
          options={SPACES}
          value={form.space_type}
          onChange={(v) => setForm({ ...form, space_type: v })}
        />

        {/* Notes */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">备注（可选）</label>
          <textarea
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="补充一些你的体验，帮助其他人…"
            rows={3}
            className="w-full px-4 py-3 rounded-xl bg-card border border-border text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
        >
          {loading ? "提交中…" : "提交"}
        </button>
      </form>
    </div>
  );
};

export default ReportPage;
