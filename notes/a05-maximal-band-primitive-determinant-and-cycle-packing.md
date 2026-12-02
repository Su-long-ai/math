# A05 — maximal-band primitive determinant cell and edge-disjoint rainbow cycles

**Status.** Structural reduction only; the unrestricted scalar eighth remains OPEN.

This is the current A05 integration point as of 2026-12-02. It supersedes the earlier fixed-row multi-carry branch as the primary maximal-counterexample route. Those multi-carry notes remain valid auxiliary reductions away from a maximal excess band.

## 1. The maximal-band cell is one carry with many tiny rows

Let
\[
E_8(P,A)=n^{5+\delta_*+o(1)},\qquad \delta_*>0,
\]
and choose a dyadic Fourier band carrying \(n^{5+\delta_*-o(1)}\).

A01's global-eighth self-bootstrap gives one dyadic first-prime row scale
\[
N_g\asymp R,\qquad R\le n^{\delta_*/4+o(1)}
\]
which still carries the supercritical normalized energy. The same maximal-band inverse and heavy-cell trimming give one genuine
\[
p\asymp n^{2-o(1)},\qquad t\ne0,\qquad p\mid t
\]
with at least
\[
m_{p,t}\ge n^{1+\delta_*/2-o(1)}
\]
four-distinct records, while every participating score row has size at most \(n^{\delta_*/4+o(1)}\).

Since a row contributes at most
\[
C_g(t)\ll n^{o(1)}N_g\le n^{\delta_*/4+o(1)}
\]
records, the number of active score rows is at least
\[
\boxed{R_p(t)\ge n^{1+\delta_*/4-o(1)}.} \tag{1}
\]

This is the primary A05 geometry: one exact carry, superlinearly many score rows, and every row tiny.

## 2. A02 turns the same cell into a large primitive determinant family

Depress the cubic to \(f(u)=u^3+\kappa u\). For a record write
\[
\tau=f(x)+f(w)-f(y)-f(z)=t,
\]
\[
s=x+w,\quad r=y+z,\quad
a=x^2-xw+w^2+\kappa,\quad
b=y^2-yz+z^2+\kappa.
\]
Then
\[
sa-rb=t.
\]

A02's fixed-pair-sum fibre theorem says that for fixed \((t,s,r)\), the nonzero-norm fibre is \(n^{o(1)}\), while the entire zero-norm sector is only \(n^{1+o(1)}\). Since the cell contains \(n^{1+\delta_*/2-o(1)}\) records, after deleting the zero-norm sector it has
\[
\boxed{n^{1+\delta_*/2-o(1)}}
\]
distinct nonresonant pair-sum points \((s,r)\).

A02's first-prime cleanup removes only \(n^{1+o(1)}\) records and gives
\[
p\nmid s r a b.
\]
Write
\[
g_0=\gcd(s,r),\qquad h_0=\gcd(a,b),
\]
\[
s=g_0s_0,\quad r=g_0r_0,\quad
a=h_0a_0,\quad b=h_0b_0.
\]
A07's primitive determinant identity gives
\[
g_0h_0\mid t,\qquad
s_0a_0-r_0b_0=\frac{t}{g_0h_0}.
\]
There are only \(n^{o(1)}\) possible divisor pairs \((g_0,h_0)\). Pigeonhole therefore leaves a subfamily of the same power size with common \(g_0,h_0\), hence one common nonzero integer
\[
\boxed{T=\frac{t}{g_0h_0},\qquad p\mid T,} \tag{2}
\]
and
\[
\boxed{s_0a_0-r_0b_0=T,\qquad
p\nmid s_0r_0a_0b_0.} \tag{3}
\]
The four primitive entries also inherit A07's polynomial lower bounds after the paid conductor trims.

Thus the bad cell contains many physical primitive \(2\times2\) matrices with **one exact determinant \(T\)**, not merely determinants divisible by \(p\). Their first-prime score-row colors remain distinct after retaining one record per active row; the tiny-row cap ensures that the common-\((g_0,h_0)\) subfamily still occupies at least \(n^{1+\delta_*/4-o(1)}\) rows.

This is the sharp A05 input to A02's live determinant-incidence problem.

## 3. Common lifted-root shift survives the maximal-band exponent

For the same genuine prime, write
\[
P(x)=\rho_x+pL_x,\qquad 0\le\rho_x<p,
\]
and
\[
V_p(x)=(\rho_x,L_x).
\]
For a same-row record, the exact first-prime residue carry is
\[
V_p(x)+V_p(w)-V_p(y)-V_p(z)
=(p\eta,K-\eta),\qquad \eta\in\{-1,0,1\},
\]
where \(t=pK\).

Choose one record in each of the \(R_p(t)\) active rows in the common primitive-determinant subfamily. Pigeonholing the three possible borrow values leaves at least
\[
\boxed{n^{1+\delta_*/4-o(1)}}
\]
distinct row colors realizing **one common lifted shift** \((p\eta,K-\eta)\).

This is the correct joint normal form:
- one exact \((p,t)\);
- one exact primitive determinant \(T\);
- superlinearly many distinct score rows;
- tiny row populations;
- one common translated parallelogram vector on the same \(n\) physical lifted roots.

No claim is made that the row colors alone determine the pair-sum points.

## 4. The earlier multi-carry branch is now secondary

A05's notes on a fixed chord meeting many exact carries and the resulting two-dimensional carry-by-row fan are valid for a general one-prime support excess. They are not the best route on a maximal excess band: A01's self-bootstrap already supplies a single exact carry with superlinear many **tiny** rows.

Do not spend the primary effort proving a sublinear active-row bound, or extending the fixed-chord fan. The maximal-band cell is stronger and more rigid.

## 5. Carry phases on closed cycles are a no-go

Main's 2026-12-02 identity is exact. If a physical root cycle is
\[
x_0\to x_1\to\cdots\to x_m=x_0
\]
and
\[
P(x_i)-P(x_{i+1})=g_i+p k_i,\qquad 0\le g_i<p,
\]
then
\[
\sum_i(P(x_i)-P(x_{i+1}))=0
\]
forces
\[
\boxed{\sum_i k_i=-\frac1p\sum_i g_i.} \tag{4}
\]
Therefore a phase depending only on \(\sum_i k_i\) is already determined by the row residues. It cannot be counted as an independent oscillatory degree of freedom.

The next phase must retain a non-cocyclic physical label: A01's cofactor determinant \(\Omega\), a mixed resultant, or an equivalent derivative/square-sum observable.

## 6. A05 cycle packing is much stronger than one cycle

The maximal-band graph has at most \(n\) physical vertices and
\[
e(G)\ge n^{1+\gamma-o(1)},\qquad \gamma=\delta_*/4.
\]
Each edge is one record from a distinct score row. The A05/A07 rooted-conflict parameter for the arithmetic colors is \(n^{o(1)}\), and edge deletion cannot increase it.

Choose fixed \(k\) with \(1/k<\gamma\). The same Janzer rainbow-cycle theorem used in the existing A05 cycle reduction applies to **every remaining subgraph** with at least
\[
n^{1+1/k+o(1)}
\]
edges. Repeatedly find a fully rainbow \(C_{2k}\) and delete only its \(2k\) graph edges. Stop only when fewer than \(n^{1+1/k+o(1)}\) edges remain. This produces
\[
\boxed{\gg n^{1+\gamma-o(1)}}
\]
pairwise edge-disjoint cycles, each individually having:
- the same genuine \((p,t)\);
- \(2k\) distinct score rows;
- all \(6k\) physical roots distinct within the cycle;
- the existing rainbow conditions on \(h,A,B,C,R,\Omega,N\).

The cycles need not be vertex-disjoint from one another, and companion roots may repeat across different cycles. No such stronger disjointness is claimed.

By A01's fixed-\((t,\Omega)\) subpower fibre, one may first retain one record per exact integer \(\Omega\) at a subpower cost. Thus the packed edge family can additionally be taken globally injective in the **integer** cofactor determinant \(\Omega\). This does not yet imply distinct residues \(\Omega\bmod p\).

## 7. The cofactor determinant is not a carry coboundary

For \(P(X)=aX^3+bX^2+cX+d\), put
\[
q(u,v)=a(u^2+uv+v^2)+b(u+v)+c.
\]
For the two chords \((x,y)\) and \((z,w)\),
\[
\Omega=(x-y)q(z,w)-(z-w)q(x,y).
\]
Its exact mixed finite difference is
\[
\boxed{
\begin{aligned}
&\Omega(x+1,y,z+1,w)-\Omega(x+1,y,z,w)\\
&\quad-\Omega(x,y,z+1,w)+\Omega(x,y,z,w)\\
&=a(2z+w-2x-y).
\end{aligned}} \tag{5}
\]
For a genuine cubic this is not the zero polynomial. Hence \(\Omega\) cannot be written as a sum of one-root potentials \(A(x)+B(y)+C(z)+D(w)\). Unlike the carry, it is not forced to telescope around a physical root cycle.

This only establishes that the cofactor phase is a legitimate non-cocyclic candidate. It does **not** establish cancellation.

## 8. Live target

Use the common primitive determinant family (2)--(3), the common lifted shift, and the edge-disjoint rainbow-cycle packing to attack one of two equivalent interfaces:

1. **Arithmetic:** bound the number of physically generated primitive matrices
   \[
   (s_0,r_0,a_0,b_0),\quad s_0a_0-r_0b_0=T,\quad p\mid T,
   \]
   with all entries \(p\)-units, many distinct row colors, and the same lifted-root provenance.

2. **Signed:** prove a row-normalized cofactor-chirp / cycle-trace estimate for the packed cycles, retaining \(1/N_g\), the actual physical coefficients, and the joint \((g,\Omega,D_{\rm sec})\) constant-fibre code. A bare carry phase is excluded by (4); a bare complete-field chirp estimate is insufficient because actual coefficients depend on both gap and endpoint.

The generic \(3/4\) hereditary-core barrier remains sharp. A near-linear core under the actual maximal-band counterexample hypotheses remains OPEN.
