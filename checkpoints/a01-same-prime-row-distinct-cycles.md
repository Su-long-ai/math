# A01 checkpoint — one bad \((p,t)\) cell forces row-distinct long cycles

**CLAIM — PROVED.**

From the single-cell square-root barrier choose one retained record per active score row:
\[
m\ge n^{1+\delta/2-o(1)}
\]
records at the same exact level \(t\) and same genuine first prime \(p\), with globally distinct row colors \(g\).

Apply A07's fixed-level arithmetic-color cycle extraction.  The existing thinning makes
\[
c,d,h,A,B
\]
proper colors, while \(g\) is already globally distinct and costs nothing.

For every fixed
\[
1/k<\delta/2,
\]
the cell contains
\[
\boxed{
Z^{g,hAB}_{k,p,t}
\ge n^{k\delta-o(1)}
}
\]
ordered endpoint-disjoint \(2k\)-cycles.

Every such cycle has:

- all \(6k\) physical roots distinct;
- all \(2k\) first-prime row colors \(g_j\) distinct;
- all \(2k\) values of \(h,A,B\) distinct;
- one common prime \(p\) and one common exact level \(t\);
- the full nondegenerate smooth-secant / Type-II first-prime package on every edge.

The exact cycle transition is
\[
P(x_{i+1})-P(x_i)=b_{2i-1}-b_{2i},
\]
and
\[
g_j\equiv-b_j\pmod p.
\]

**NEXT.** Build a genuine cycle eliminant from the smooth-secant or Type-II determinant equations.  Merely multiplying the redundant congruence \(p\mid t\) gives no information; the eliminant must use the distinct nondegenerate edge geometry.
