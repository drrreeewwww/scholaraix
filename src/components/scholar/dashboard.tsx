import {
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  CreditCard,
  LayoutDashboard,
  ListOrdered,
  LockKeyhole,
  Settings,
  Sparkles,
  UserRound,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Dashboard({ interactive = false }: { interactive?: boolean }) {
  const [platform, setPlatform] = useState("Sparx Maths");
  const [tab, setTab] = useState("Overview");
  return (
    <div className="product-stage" aria-label="Scholar X dashboard preview">
      <div className="product-window">
        <div className="window-bar">
          <i className="window-dot" />
          <i className="window-dot" />
          <i className="window-dot" />
          <div className="mx-auto flex items-center gap-1.5 text-[8px] text-muted-foreground">
            <LockKeyhole size={8} /> Scholar X / Dashboard
          </div>
        </div>
        <div className="dashboard-layout">
          <aside className="dashboard-sidebar">
            <div className="mb-3 flex items-center gap-1.5 px-1 text-[11px] font-semibold text-primary">
              <Sparkles size={14} /> Scholar X
            </div>
            {[
              { name: "Overview", icon: LayoutDashboard },
              { name: "Task queue", icon: ListOrdered },
              { name: "My package", icon: CreditCard },
              { name: "Settings", icon: Settings },
            ].map(({ name, icon: Icon }) =>
              interactive ? (
                <Button
                  key={name}
                  variant="ghost"
                  onClick={() => setTab(name)}
                  className={`dashboard-nav h-auto justify-start font-normal ${tab === name ? "selected" : ""}`}
                >
                  <Icon className="size-3!" />
                  {name}
                </Button>
              ) : (
                <div
                  key={name}
                  className={`dashboard-nav ${name === "Overview" ? "selected" : ""}`}
                >
                  <Icon size={12} />
                  {name}
                </div>
              ),
            )}
            <div className="mt-auto flex items-center gap-1.5 border-t border-border px-1 pt-3 text-[8px] text-muted-foreground">
              <UserRound size={17} />
              <div>
                Preview account
                <br />
                <span className="text-[7px]">Full Lifetime</span>
              </div>
            </div>
          </aside>
          <div className="dashboard-main">
            <div className="mb-1 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold">
                {tab === "Overview" ? "Your dashboard" : tab}
              </h3>
              <span className="demo-tag">Preview</span>
            </div>
            <p className="mb-5 text-[9px] text-muted-foreground">
              Everything in one place. Nothing in your way.
            </p>
            {tab === "Settings" ? (
              <div className="space-y-4 text-[11px]">
                <h4 className="font-medium">Account information</h4>
                <p className="text-muted-foreground">Preview account · No account connected</p>
                <p className="text-muted-foreground">
                  Account settings will be available after sign-up opens.
                </p>
              </div>
            ) : tab === "My package" ? (
              <div className="space-y-4 text-[11px]">
                <h4 className="font-medium">Full Lifetime · £12</h4>
                <p>One-time payment. Lifetime access.</p>
                <div className="space-y-2 text-muted-foreground">
                  <p>Sparx Maths</p>
                  <p>Sparx Science</p>
                  <p>Seneca</p>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div>
                    <div className="mb-1 text-[8px] text-muted-foreground">Selected platform</div>
                    {interactive ? (
                      <select
                        aria-label="Selected platform"
                        className="max-w-full rounded-sm border border-border bg-background py-1 text-[10px]"
                        value={platform}
                        onChange={(event) => setPlatform(event.target.value)}
                      >
                        <option>Sparx Maths</option>
                        <option>Sparx Science</option>
                        <option>Seneca</option>
                      </select>
                    ) : (
                      <div className="flex items-center gap-6 text-[10px] font-medium">
                        Sparx Maths <ChevronDown size={10} />
                      </div>
                    )}
                  </div>
                  <span className="status-label">System ready</span>
                </div>
                <div className="mb-4 grid grid-cols-3 divide-x divide-border border-y border-border py-3">
                  <div>
                    <p className="text-[8px] text-muted-foreground">In queue</p>
                    <p className="mt-1 text-[18px] font-medium">
                      3
                      <span className="ml-1 text-[8px] font-normal text-muted-foreground">
                        tasks
                      </span>
                    </p>
                  </div>
                  <div className="pl-3">
                    <p className="text-[8px] text-muted-foreground">Processing</p>
                    <p className="mt-1 text-[18px] font-medium">
                      1
                      <span className="ml-1 text-[8px] font-normal text-muted-foreground">
                        task
                      </span>
                    </p>
                  </div>
                  <div className="pl-3">
                    <p className="text-[8px] text-muted-foreground">Completed</p>
                    <p className="mt-1 text-[18px] font-medium">
                      8
                      <span className="ml-1 text-[8px] font-normal text-muted-foreground">
                        tasks
                      </span>
                    </p>
                  </div>
                </div>
                <div className="mb-1 flex items-center justify-between text-[10px]">
                  <h4 className="font-medium">Task queue</h4>
                  <Clock3 size={11} className="text-muted-foreground" />
                </div>
                <div className="queue-row">
                  <div>
                    <div className="mb-1 font-medium">
                      {platform === "Sparx Maths"
                        ? "Algebra · Linear equations"
                        : platform === "Sparx Science"
                          ? "Biology · Cell structure"
                          : "Science · Revision activity"}
                    </div>
                    <span className="text-[8px] text-muted-foreground">{platform}</span>
                  </div>
                  <div className="w-16">
                    <div className="mb-1.5 text-[8px] text-primary">Processing · 64%</div>
                    <div className="mini-progress" />
                  </div>
                </div>
                <div className="queue-row">
                  <span className="text-muted-foreground">Next queued activity</span>
                  <span className="text-[8px] text-muted-foreground">Queued</span>
                </div>
                <div className="queue-row">
                  <span className="text-muted-foreground">Previous activity</span>
                  <span className="flex items-center gap-1 text-[8px] text-success">
                    <Check size={10} /> Completed
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between text-[8px] text-muted-foreground">
        <span className="flex items-center gap-1">
          <CircleHelp size={10} /> Illustrative dashboard · sample tasks
        </span>
        <span>Scholar X</span>
      </div>
    </div>
  );
}
