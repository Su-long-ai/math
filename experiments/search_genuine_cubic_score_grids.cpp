// Exhaustive actual-integer K_{3,3} search in [1,M].
// Compile: c++ -O3 -std=c++17 experiments/search_genuine_cubic_score_grids.cpp -o /tmp/cubic-grid
// Run: /tmp/cubic-grid 110 [maximum pairwise companion-value gcd, 0 = no ceiling]
#include <algorithm>
#include <array>
#include <chrono>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <numeric>
#include <unordered_map>
#include <utility>
#include <vector>

using Chord = std::pair<int,int>;
struct Entry { int v; std::vector<Chord> lifts; };
static int M;
static std::vector<int> cubes;
static std::vector<Entry> support;
static std::unordered_map<int,int> loc;
static std::uint64_t total_grid_candidates = 0, total_true_grids = 0;
static int gcd_limit;

bool choose_lifts(int f, const std::array<int,3>& xs, const std::array<int,3>& ys,
                  bool strict_lengths) {
    std::vector<bool> used(M+1), used_length(M+1);
    for (int root : xs) used[root]=true;
    for (int root : ys) { if (used[root]) return false; used[root]=true; }
    std::array<int, 9> ix{};
    std::array<int, 9> order{};
    std::array<Chord, 9> selected{};
    for (int i=0; i<3; ++i) for (int j=0; j<3; ++j) {
        const int pos=3*i+j;
        const int val=f-cubes[xs[i]]+cubes[ys[j]];
        ix[pos]=loc.at(val);
        order[pos]=pos;
        if (gcd_limit) for (int prev=0; prev<pos; ++prev)
            if (std::gcd(val,support[ix[prev]].v)>gcd_limit) return false;
    }
    std::sort(order.begin(), order.end(), [&](int a,int b){
        return support[ix[a]].lifts.size() < support[ix[b]].lifts.size();
    });
    auto dfs = [&](auto&& self, int k)->bool {
        if (k==9) return true;
        const int pos=order[k];
        for (auto [c,d] : support[ix[pos]].lifts) {
            const int w=std::abs(c-d);
            if (used[c] || used[d] || (strict_lengths && used_length[w])) continue;
            used[c]=used[d]=true; used_length[w]=true; selected[pos]={c,d};
            if (self(self,k+1)) return true;
            used[c]=used[d]=false; used_length[w]=false;
        }
        return false;
    };
    if (!dfs(dfs,0)) return false;
    ++total_true_grids;
    std::cout << "f " << f << " (all 24 roots distinct; distinct nine companion lengths="
              << strict_lengths << ")\n";
    std::cout << "rows"; for (int root: xs) std::cout << " " << root;
    std::cout << "\ncols"; for (int root: ys) std::cout << " " << root;
    std::cout << "\n";
    for (int i=0; i<3; ++i) {
        for (int j=0; j<3; ++j) {
            auto [c,d]=selected[3*i+j];
            std::cout << "(" << c << "," << d << "; v=" << support[ix[3*i+j]].v << ") ";
        }
        std::cout<<"\n";
    }
    return true;
}

bool search_level(int f, const std::vector<std::uint16_t>& edges) {
    if (edges.size()<9) return false;
    std::vector<std::vector<int>> neighbors(M+1);
    for (unsigned edge : edges) neighbors[edge/M+1].push_back(edge%M+1);
    std::unordered_map<int,std::vector<int>> owners;
    for (int x=1; x<=M; ++x) {
        const auto& vs=neighbors[x];
        for (std::size_t i=0; i<vs.size(); ++i)
        for (std::size_t j=i+1; j<vs.size(); ++j)
        for (std::size_t k=j+1; k<vs.size(); ++k) {
            // Edges were inserted in the order of distinct outer pairs: monotone columns per row.
            const int tag=vs[i]+(M+1)*(vs[j]+(M+1)*vs[k]);
            auto& rows=owners[tag];
            for (std::size_t u=0; u<rows.size(); ++u)
            for (std::size_t v=u+1; v<rows.size(); ++v) {
                ++total_grid_candidates;
                std::array<int,3> xx{rows[u],rows[v],x}, yy{vs[i],vs[j],vs[k]};
                if (choose_lifts(f,xx,yy,true)) return true;
            }
            rows.push_back(x);
        }
    }
    return false;
}

int main(int argc,char** argv) {
    M = (argc>1) ? std::atoi(argv[1]) : 110;
    gcd_limit = (argc>2) ? std::atoi(argv[2]) : 0;
    if (M<4 || M>255 || gcd_limit<0) return 2;
    cubes.resize(M+1);
    for (int a=1; a<=M; ++a) cubes[a]=a*a*a;
    std::vector<std::pair<int,Chord>> all;
    for (int c=1; c<=M; ++c) for (int d=1; d<=M; ++d)
        if (c!=d) all.push_back({cubes[c]-cubes[d],{c,d}});
    std::sort(all.begin(),all.end());
    for (const auto& [v,e] : all) {
        if (support.empty() || support.back().v!=v) {
            loc[v]=int(support.size());
            support.push_back({v,{}});
        }
        support.back().lifts.push_back(e);
    }
    const int max_f=2*(M*M*M-1), batch=1<<17;
    std::uint64_t total_edges=0;
    for (int start=0; start<=max_f; start+=batch) {
        const int stop=std::min(start+batch,max_f+1);
        std::vector<std::vector<std::uint16_t>> levels(stop-start);
        for (int x=1; x<=M; ++x) for (int y=1; y<=M; ++y) {
            if (x==y) continue;
            const int base=cubes[x]-cubes[y];
            auto lo=std::lower_bound(support.begin(),support.end(),start-base,
                                     [](const Entry& a,int v){return a.v<v;});
            for (auto it=lo; it!=support.end() && it->v<stop-base; ++it) {
                bool legal=false;
                for (auto [c,d]: it->lifts)
                    if (c!=x && c!=y && d!=x && d!=y) { legal=true; break; }
                if (legal) {
                    levels[base+it->v-start].push_back((x-1)*M+(y-1));
                    ++total_edges;
                }
            }
        }
        for (int f=start; f<stop; ++f)
            if (search_level(f,levels[f-start])) {
                std::cout<<"M "<<M<<" complete score prefix through "<<f
                         <<" candidate boxes in prefix "<<total_grid_candidates<<"\n";
                return 0;
            }
    }
    std::cout<<"M "<<M<<" exhaustive nonnegative f, edges "<<total_edges
             <<", graph candidates "<<total_grid_candidates<<", full grids "<<total_true_grids<<"\n";
}
