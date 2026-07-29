const fs = require('fs');

// =========== Fix AIFeedbackPanel.jsx ===========
let content = fs.readFileSync('c:/Users/BUNTY/Downloads/ai-resume-builder/ai-resume-builder/frontend/src/components/Feedback/AIFeedbackPanel.jsx', 'utf8');

// Fix 1: isAnalyzing block - missing closing divs for the h-16 wrapper div and relative div
content = content.replace(
  '            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-accent-400 to-purple-500 animate-pulse p-0.5">\n              <div className="flex h-full w-full items-center justify-center rounded-2xl bg-white/90 dark:bg-slate-900/90">\n                <Loader2 size={28} className="animate-spin-slow text-accent-600" />\n              </div>\n          </div>\n          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">\n            Reviewing your resume against role expectations...\n          </p>\n        </div>\n      )',
  '            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-accent-400 to-purple-500 animate-pulse p-0.5">\n              <div className="flex h-full w-full items-center justify-center rounded-2xl bg-white/90 dark:bg-slate-900/90">\n                <Loader2 size={28} className="animate-spin-slow text-accent-600" />\n              </div>\n            </div>\n          </div>\n          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">\n            Reviewing your resume against role expectations...\n          </p>\n        </div>\n      )'
);

// Fix 2: analysis missingKeywords - add closing div and fix )} structure
content = content.replace(
  '              <div className="flex flex-wrap gap-2">\n                {analysis.missingKeywords.map((kw, i) => (\n                  <span key={i} className={`glass-badge border border-dashed border-slate-300/60 dark:border-slate-600/60 text-slate-500 dark:text-slate-400 stagger-${Math.min(i + 1, 8)} glow-hover`}>\n                    {kw}\n                  </span>\n                ))}\n              </div>\n          )}\n          <p className="text-xs text-slate-400 italic animate-wiggle">\n            Detailed suggestions are highlighted inline next to each resume section below.\n          </p>\n        </div>\n      )',
  '              <div className="flex flex-wrap gap-2">\n                {analysis.missingKeywords.map((kw, i) => (\n                  <span key={i} className={`glass-badge border border-dashed border-slate-300/60 dark:border-slate-600/60 text-slate-500 dark:text-slate-400 stagger-${Math.min(i + 1, 8)} glow-hover`}>\n                    {kw}\n                  </span>\n                ))}\n              </div>\n            </div>\n          )}\n          <p className="text-xs text-slate-400 italic animate-wiggle">\n            Detailed suggestions are highlighted inline next to each resume section below.\n          </p>\n        </div>\n      )'
);

fs.writeFileSync('c:/Users/BUNTY/Downloads/ai-resume-builder/ai-resume-builder/frontend/src/components/Feedback/AIFeedbackPanel.jsx', content, 'utf8');
console.log('AIFeedbackPanel.jsx: Fixed');

// =========== Fix HistoryAnalyticsPanel.jsx ===========
let hist = fs.readFileSync('c:/Users/BUNTY/Downloads/ai-resume-builder/ai-resume-builder/frontend/src/components/Feedback/HistoryAnalyticsPanel.jsx', 'utf8');

// Fix 1: Actions bar - close the outer div properly
hist = hist.replace(
  '          </div>\n      )\n\n      {/* History List */}',
  '          </div>\n        </div>\n      )\n\n      {/* History List */}'
);

// Fix 2: History item button - close the outer button div 
hist = hist.replace(
  '                  </div>\n                <div className="flex items-center gap-2 shrink-0">\n                  {entry.data?.overallScore !== undefined && (\n                    <span\n                      className={`text-xs font-bold ${getScoreColor(\n                        entry.data.overallScore\n                      )}`}\n                    >\n                      {entry.data.overallScore}\n                    </span>\n                  )}\n                  {entry.data?.atsScore?.overall !== undefined && (\n                    <span\n                      className={`text-xs font-bold ${getScoreColor(\n                        entry.data.atsScore.overall\n                      )}`}\n                    >\n                      {entry.data.atsScore.overall}\n                    </span>\n                  )}\n                  {expandedId === entry.id ? (\n                    <ChevronDown size={14} className="text-slate-400" />\n                  ) : (\n                    <ChevronRight size={14} className="text-slate-400" />\n                  )}\n                </div>\n              </button>',
  '                  </div>\n                </div>\n                <div className="flex items-center gap-2 shrink-0">\n                  {entry.data?.overallScore !== undefined && (\n                    <span\n                      className={`text-xs font-bold ${getScoreColor(\n                        entry.data.overallScore\n                      )}`}\n                    >\n                      {entry.data.overallScore}\n                    </span>\n                  )}\n                  {entry.data?.atsScore?.overall !== undefined && (\n                    <span\n                      className={`text-xs font-bold ${getScoreColor(\n                        entry.data.atsScore.overall\n                      )}`}\n                    >\n                      {entry.data.atsScore.overall}\n                    </span>\n                  )}\n                  {expandedId === entry.id ? (\n                    <ChevronDown size={14} className="text-slate-400" />\n                  ) : (\n                    <ChevronRight size={14} className="text-slate-400" />\n                  )}\n                </div>\n              </button>'
);

// Fix 3: missingKeywords - close the outer div
hist = hist.replace(
  '                      </div>\n                  )}\n\n                  {entry.data?.improvements',
  '                      </div>\n                    </div>\n                  )}\n\n                  {entry.data?.improvements'
);

// Fix 4: improvements - close the outer div
hist = hist.replace(
  '                        ).size}{" "}\n                        sections\n                      </p>\n                    </div>\n                  )}\n                </div>\n              )}\n            </div>\n          ))}\n        </div>',
  '                        ).size}{" "}\n                        sections\n                      </p>\n                    </div>\n                  )}\n                </div>\n              )}\n            </div>\n          ))}\n        </div>'
);

fs.writeFileSync('c:/Users/BUNTY/Downloads/ai-resume-builder/ai-resume-builder/frontend/src/components/Feedback/HistoryAnalyticsPanel.jsx', hist, 'utf8');
console.log('HistoryAnalyticsPanel.jsx: Fixed');
