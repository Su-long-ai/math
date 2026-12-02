// Exact B08 audit of the A08.20 high-height depth-one family.
// Build: g++ -O3 -std=c++17 b08_a08_20_cross_packet_audit.cpp -o audit
// Run:   ./audit
//
// This reconstructs the deterministic 392-parameter root set, then performs
// an exhaustive ordered-pair-score join over the entire 1,568-root set at
// the exact level T=p. It is deliberately independent of the designated
// parameter-by-parameter witness list.

#include <bits/stdc++.h>
using namespace std;
using i64 = long long;

struct PairRec { i64 score; int x, y; };
struct Group { i64 score; int lo, hi; };
struct Record { int x, y, z, w, g, gx, ha, hb; };

static i64 cube(i64 x) { return x * x * x; }
static int modp(i64 x, int p) {
    x %= p;
    if (x < 0) x += p;
    return (int)x;
}
static bool is_prime(int n) {
    if (n < 2) return false;
    for (int d = 2; 1LL * d * d <= n; ++d)
        if (n % d == 0) return false;
    return true;
}
static int invmod(int a, int p) {
    i64 x = a, y = p, u = 1, v = 0;
    while (y) {
        i64 q = x / y;
        i64 nx = x - q * y; x = y; y = nx;
        i64 nu = u - q * v; u = v; v = nu;
    }
    if (x != 1) throw runtime_error("nonunit modular denominator");
    return modp(u, p);
}
static int projective_height(i64 num, i64 den, int p) {
    int d = modp(den, p);
    if (!d) return p;
    int alpha = (int)(1LL * modp(num, p) * invmod(d, p) % p);
    int best = p;
    int limit = (int)sqrt((double)p) + 2;
    for (int k = 1; k <= limit; ++k) {
        int m = (int)(1LL * k * alpha % p);
        if (m > p / 2) m -= p;
        m = abs(m);
        if (m && gcd(k, m) == 1)
            best = min(best, max(k, m));
    }
    return best;
}
static array<i64,4> roots(int u, int b) {
    i64 x = 2LL*u*u + 4LL*b*u + 4LL*u + 7LL*b + 1;
    i64 y = 2LL*u*u + 4LL*b*u + 3LL*u + 5LL*b;
    i64 z = 2LL*u*u + 4LL*b*u + 5LL*u + 7LL*b + 2;
    i64 w = 2LL*u*u + 4LL*b*u + 4LL*u + 5LL*b + 2;
    return {x,y,z,w};
}
static array<int,4> support_key(int x,int y,int z,int w) {
    array<int,4> s={x,y,z,w};
    sort(s.begin(),s.end());
    return s;
}

int main() {
    constexpr int b=400, p=478801;
    if (!is_prime(p)) throw runtime_error("p is not prime");

    vector<array<i64,4>> packet(401);
    vector<array<int,4>> cube_residue(401);
    vector<int> first_row(401);
    vector<vector<int>> conflicts(401);

    for (int u=1;u<=b;++u) {
        packet[u]=roots(u,b);
        for (int i=0;i<4;++i)
            cube_residue[u][i]=modp(cube(packet[u][i]),p);
        first_row[u]=modp(cube(packet[u][0])-cube(packet[u][1]),p);
        if (set<i64>(packet[u].begin(),packet[u].end()).size()!=4)
            throw runtime_error("a parameter packet is not four-distinct");
    }

    // Reproduce B01's deterministic minimum-current-degree thinning.
    for (int u=1;u<=b;++u) if (u!=398) {
        for (int v=u+1;v<=b;++v) if (v!=398) {
            bool conflict = first_row[u]==first_row[v];
            set<int> left(cube_residue[u].begin(),cube_residue[u].end());
            for (int r:cube_residue[v]) conflict |= left.count(r)>0;
            if (conflict) {
                conflicts[u].push_back(v);
                conflicts[v].push_back(u);
            }
        }
    }

    set<int> remaining;
    for (int u=1;u<=b;++u) if (u!=398) remaining.insert(u);
    vector<int> chosen;
    while (!remaining.empty()) {
        int best=-1, best_degree=INT_MAX;
        for (int u:remaining) {
            int degree=0;
            for (int v:conflicts[u]) degree += remaining.count(v);
            if (degree<best_degree || (degree==best_degree && (best<0 || u<best))) {
                best=u; best_degree=degree;
            }
        }
        chosen.push_back(best);
        remaining.erase(best);
        for (int v:conflicts[best]) remaining.erase(v);
    }
    if (chosen.size()!=392) throw runtime_error("deterministic thinning changed");

    vector<i64> A;
    map<array<int,4>,int> expected_supports;
    for (int u:chosen) {
        auto r=packet[u];
        for (i64 x:r) A.push_back(x);
    }
    sort(A.begin(),A.end());
    if (A.size()!=1568 || adjacent_find(A.begin(),A.end())!=A.end())
        throw runtime_error("selected root packets are not globally disjoint");
    if (A.back()!=955205) throw runtime_error("unexpected M");
    unordered_map<i64,int> root_id;
    root_id.reserve(A.size()*2);
    for (int i=0;i<(int)A.size();++i) root_id[A[i]]=i;

    for (int u:chosen) {
        auto r=packet[u];
        array<int,4> s;
        for (int i=0;i<4;++i) s[i]=root_id.at(r[i]);
        sort(s.begin(),s.end());
        expected_supports[s]=u;
    }
    if (expected_supports.size()!=392)
        throw runtime_error("parameter support count changed");

    // Check the designated high-height orientation and its exact two lifts.
    set<int> designated_g, designated_gx;
    set<int> designated_edge_endpoints;
    int designated_high=0, min_ha=p, max_ha=0, min_hb=p, max_hb=0;
    for (int u:chosen) {
        auto r=packet[u];
        i64 x=r[0], y=r[1], z=r[2], w=r[3];
        if (cube(x)-cube(y)-cube(z)+cube(w)!=p)
            throw runtime_error("designated exact level is not p");
        i64 j=x-y, jp=z-w, k=x-z, ell=y-w;
        int ha=projective_height(j,jp,p);
        int hb=projective_height(k,ell,p);
        if (16LL*ha*ha>=p && 16LL*hb*hb>=p) {
            ++designated_high;
            min_ha=min(min_ha,ha); max_ha=max(max_ha,ha);
            min_hb=min(min_hb,hb); max_hb=max(max_hb,hb);
            int g=modp(cube(x)-cube(y),p);
            int gx=modp(cube(x)-cube(z),p);
            designated_g.insert(g);
            designated_gx.insert(gx);
            designated_edge_endpoints.insert(root_id.at(x));
            designated_edge_endpoints.insert(root_id.at(y));

            i64 rho=u+2LL*b;
            if (j!=rho+1 || jp!=rho)
                throw runtime_error("A08.20 gap formula changed");
            i64 q=x*x+x*y+y*y, qp=z*z+z*w+w*w;
            i64 U=(rho*j-(rho+1)*jp)/p;
            i64 V=(rho*qp-(rho+1)*q)/p;
            if (U!=0 || V!=-1)
                throw runtime_error("A08.20 exact lift pair changed");
        }
    }
    if (designated_high!=223 || (int)designated_g.size()!=223 ||
        (int)designated_gx.size()!=223 || (int)designated_edge_endpoints.size()!=446)
        throw runtime_error("designated high subset is not the expected rainbow matching");
    if (min_ha!=217 || max_ha!=649 || min_hb!=173 || max_hb!=399)
        throw runtime_error("unexpected designated height range");

    // Exhaustive exact join over every ordered pair of distinct roots.
    vector<PairRec> pairs;
    pairs.reserve(A.size()*(A.size()-1));
    for (int x=0;x<(int)A.size();++x)
        for (int y=0;y<(int)A.size();++y)
            if (x!=y) pairs.push_back({cube(A[x])-cube(A[y]),x,y});
    sort(pairs.begin(),pairs.end(),[](const PairRec& a,const PairRec& b) {
        if (a.score!=b.score) return a.score<b.score;
        if (a.x!=b.x) return a.x<b.x;
        return a.y<b.y;
    });

    vector<Group> groups;
    for (int i=0;i<(int)pairs.size();) {
        int j=i+1;
        while (j<(int)pairs.size() && pairs[j].score==pairs[i].score) ++j;
        groups.push_back({pairs[i].score,i,j});
        i=j;
    }

    vector<Record> records;
    long long raw_join_pairs=0;
    for (const Group& G:groups) {
        auto it=lower_bound(groups.begin(),groups.end(),G.score-p,
            [](const Group& a,i64 value){return a.score<value;});
        if (it==groups.end() || it->score!=G.score-p) continue;
        raw_join_pairs += 1LL*(G.hi-G.lo)*(it->hi-it->lo);
        for (int i=G.lo;i<G.hi;++i) {
            const auto& L=pairs[i];
            for (int j=it->lo;j<it->hi;++j) {
                const auto& R=pairs[j];
                if (L.x==R.x || L.x==R.y || L.y==R.x || L.y==R.y)
                    continue;
                int g=modp(cube(A[L.x])-cube(A[L.y]),p);
                int gx=modp(cube(A[L.x])-cube(A[R.x]),p);
                records.push_back({L.x,L.y,R.x,R.y,g,gx,0,0});
            }
        }
    }
    if (records.size()!=1568)
        throw runtime_error("full exact join did not return 1,568 records");

    map<array<int,4>,vector<int>> all_by_support;
    for (int i=0;i<(int)records.size();++i) {
        const auto& r=records[i];
        all_by_support[support_key(r.x,r.y,r.z,r.w)].push_back(i);
    }
    if (all_by_support.size()!=392)
        throw runtime_error("full join produced a cross-packet support");
    for (const auto& [s,ids]:all_by_support) {
        if (ids.size()!=4 || !expected_supports.count(s))
            throw runtime_error("support is not exactly one four-orientation packet");
    }

    // Audit all local first-prime units and both projective heights.
    int generic_units=0, high_both=0;
    set<int> all_high_g, all_high_gx;
    map<array<int,4>,int> high_support_multiplicity;
    int full_min_ha=p, full_max_ha=0, full_min_hb=p, full_max_hb=0;
    for (auto r:records) {
        i64 x=A[r.x], y=A[r.y], z=A[r.z], w=A[r.w];
        i64 j=x-y, jp=z-w, k=x-z, ell=y-w;
        i64 h=x-y-z+w, q=x*x-y*y-z*z+w*w;
        i64 R=(x-y)*(x-z)*(w-y)*(w-z);
        i64 Delta=j*jp*((z+w)-(x+y));
        i64 Omega=j*(z*z+z*w+w*w)-jp*(x*x+x*y+y*y);
        if (!modp(x,p)||!modp(y,p)||!modp(z,p)||!modp(w,p)||
            !modp(j,p)||!modp(jp,p)||!modp(k,p)||!modp(ell,p)||
            !r.g||!r.gx||!modp(h,p)||!modp(q,p)||!modp(R,p)||
            !modp(Delta,p)||!modp(Omega,p))
            continue;
        ++generic_units;
        r.ha=projective_height(j,jp,p);
        r.hb=projective_height(k,ell,p);
        if (16LL*r.ha*r.ha>=p && 16LL*r.hb*r.hb>=p) {
            ++high_both;
            all_high_g.insert(r.g);
            all_high_gx.insert(r.gx);
            full_min_ha=min(full_min_ha,r.ha); full_max_ha=max(full_max_ha,r.ha);
            full_min_hb=min(full_min_hb,r.hb); full_max_hb=max(full_max_hb,r.hb);
            high_support_multiplicity[support_key(r.x,r.y,r.z,r.w)]++;
        }
    }
    if (generic_units!=1568 || high_both!=892 ||
        high_support_multiplicity.size()!=223)
        throw runtime_error("full generic/high-height audit changed");
    for (const auto& [s,m]:high_support_multiplicity)
        if (m!=4) throw runtime_error("high support lost one of its four orientations");

    // The 392 exact supports are pairwise root-disjoint. Therefore any graph
    // using one edge per physical support is a matching: a cycle needs two
    // different supports sharing a graph vertex, which is impossible.
    // The designated high-high subgraph has 223 edges and 446 distinct ends.

    cout << "B08 A08.20 full integer cross-packet audit: PASS\n";
    cout << "p=" << p << " T=" << p
         << " n=" << A.size() << " M=" << A.back()
         << " M/p=" << fixed << setprecision(6) << (double)A.back()/p
         << " M/n^2=" << (double)A.back()/(A.size()*1.0*A.size()) << "\n";
    cout << "chosen_parameters=" << chosen.size()
         << " exact_ordered_records=" << records.size()
         << " unique_four_root_supports=" << all_by_support.size()
         << " orientations_per_support=4\n";
    cout << "generic_unit_records=" << generic_units
         << " high_both_oriented_records=" << high_both
         << " high_both_unique_supports=" << high_support_multiplicity.size() << "\n";
    cout << "designated_high_high_rainbow_matching=" << designated_high
         << " first_colours=" << designated_g.size()
         << " crossed_colours=" << designated_gx.size()
         << " distinct_graph_endpoints=" << designated_edge_endpoints.size() << "\n";
    cout << "designated_height_alpha=" << min_ha << ".." << max_ha
         << " beta=" << min_hb << ".." << max_hb
         << " threshold=sqrt(p)/4\n";
    cout << "all_high_orientation_colours=" << all_high_g.size()
         << "," << all_high_gx.size()
         << " all_high_height_ranges_alpha=" << full_min_ha << ".." << full_max_ha
         << " beta=" << full_min_hb << ".." << full_max_hb << "\n";
    cout << "cross_packet_supports=0 cycles_with_distinct_supports=0\n";
    cout << "Interpretation: 223 genuinely high-high, separately rainbow records,"
         << " but only a root-disjoint matching; not a superlinear cycle family.\n";
}
