# B09 checkpoint 10 — primitive exact-carry determinant and fixed-determinant theorem audit

Date: 2026-12-02  
Owner: B09 / anchored conic incidence  
Target branch: `research/aux-b09-anchored-conic-incidence`  
Status: **proved exact doubly-primitive carry lift; fixed-determinant literature audited and found too coarse for the physical sparse-root weight.** No closing theorem is claimed.

## 1. Exact carry determinant

Let
\[
P(X)=X^3+\kappa X+c_0,\qquad
q(a,b)=a^2+ab+b^2+\kappa,
\]
so that
\[
P(a)-P(b)=(a-b)q(a,b).
\]
Take a physical record \((x,y,z,w)\), and write
\[
j=x-y,\quad j'=z-w,\quad
q_1=q(x,y),\quad q_2=q(z,w),\quad
t=P(x)-P(y)-P(z)+P(w).
\]
Assume
\[
p\mid t,\qquad p\nmid j j' q_1.
\]
Let \(\alpha_0\in\{0,\ldots,p-1\}\) be the unique representative of
\[
\alpha_0\equiv j(j')^{-1}\pmod p.
\]
Define the exact carry digits
\[
u=\frac{j-\alpha_0j'}p,\qquad
v=\frac{q_2-\alpha_0q_1}p.
\]
The second quotient is integral because
\[
t=j q_1-j'q_2\equiv j'(\alpha_0q_1-q_2)\pmod p
\]
and \(p\nmid j'\). Direct expansion gives the exact integer determinant identity
\[
\boxed{\frac tp=u q_1-j'v.}
\tag{1}
\]

This lift preserves both row gcds exactly:
\[
\boxed{\gcd(u,j')=\gcd(j,j'),\qquad
\gcd(v,q_1)=\gcd(q_2,q_1).}
\tag{2}
\]
Indeed, \(pu=j-\alpha_0j'\), \(pv=q_2-\alpha_0q_1\), and \(p\) is coprime to \(j'q_1\). Thus if the original gap pair and cofactor pair are primitive, the two rows of
\[
\begin{pmatrix}u&j'\\v&q_1\end{pmatrix}
\]
are primitive as well. This is an exact arithmetic statement, not a congruence-only shadow.

The physical record is recoverable with bounded multiplicity from \((j,q_1,j',q_2)\): for fixed nonzero gap \(j\) and cofactor value \(q_1\), the quadratic equation \(q(x,x-j)=q_1\) has at most two roots \(x\); likewise for \((j',q_2)\). Since \(\alpha_0\) is fixed by \((j,j')\), the carry matrix plus \(p\) has at most four physical lifts.

## 2. Exact scale audit

At the critical sparse-root scale \(M/p=n^{o(1)}\), \(p\asymp n^2\), and \(|x|,|y|,|z|,|w|\le M\):
\[
|j'|\ll M=p^{1+o(1)},\qquad
|u|\le \frac{|j|+p|j'|}{p}\ll p^{1+o(1)},
\]
while
\[
|q_1|\ll M^2=p^{2+o(1)},\qquad
|v|\le\frac{|q_2|+p|q_1|}{p}\ll p^{2+o(1)}.
\]
Also
\[
|t/p|\ll M^3/p=p^{2+o(1)}.
\]
So the determinant matrix is **anisotropic**: its first row is at scale \(p\), its second row at scale \(p^2\). The exact first-prime condition says every prime divisor of \(t/p\) is at least \(p\) (the factor \(p\) itself may still divide \(t/p\)).

## 3. Chapman–Mudgal fixed-determinant theorem: why the generic count is not enough

Source: Jonathan Chapman and Akshat Mudgal, *Counting \(2\times2\) integer matrices with a given determinant*, arXiv:2509.20259, Theorem 1.1:
https://arxiv.org/abs/2509.20259

For \(1\le h\le2N^2\), their theorem counts **all** integer matrices with determinant \(h\) and all four entries in \([-N,N]\):
\[
T(h,N)=\frac{16}{\zeta(2)}N^2
\left(\sum_{d\mid h}\frac1d\right)
+O_\varepsilon(N^\varepsilon(N+h)).
\tag{3}
\]
The determinant in (1) has \(|h|=|t/p|\le p^{2+o(1)}\). If we take \(N=p^{2+o(1)}\) so that all four entries fit, (3) is of size \(p^{4+o(1)}\), far above the physical record budget \(n^4=p^{2+o(1)}\). Taking \(N=p\) would exploit the first-row scale, but the second row \((v,q_1)\) does not fit.

Even if an additional reduction balanced all entries to \(N\asymp p\), the determinant is in the high range \(h\asymp N^2\). Chapman–Mudgal Theorem 1.2 proves a lower bound showing that the error term in (3) is of order \(h\) for \(N^{1+\delta}\le h\le2N^2\). Thus a generic fixed-determinant count cannot be expected to save a power at this scale. Moreover, when \(h=t/p\) is \(p\)-rough and \(h\ll p^2\), its divisor factor satisfies
\[
\sum_{d\mid h}\frac1d=1+O(1/p),
\]
so the main term remains a constant multiple of \(N^2\); roughness alone does not create a power saving.

This is a useful negative control: the determinant identity is exact, but **counting all determinant matrices forgets the sparse physical pair image**.

## 4. Weighted determinant theorem audit

Source: Satadal Ganguly and Rachita Guria, *Lattice points on determinant surfaces and the spectrum of the automorphic Laplacian*, arXiv:2410.04637v3:
https://arxiv.org/abs/2410.04637

Relevant statements:

- Theorem 1.2 permits an arbitrary subpower sequence on one matrix entry, but its error is \(O_\varepsilon(\max(|h|,N^{5/3+\varepsilon}))\).
- Theorem 1.4 permits periodic arithmetic weights on two entries (with distinct prime periods in the stated version), with error \(O(X^{5/3+\varepsilon})\).
- Theorem 1.6 permits smooth weights on all four entries and gives an error \(O(|h|^\theta X^{1+\varepsilon})\), but the weights must come from a fixed smooth compactly supported profile.

These are closer to the desired signed/weighted problem, but none accepts the present physical weight. The root-set indicator is the nonseparable relation
\[
(j,q_1)\in\{(x-y,q(x,y)):x,y\in A\},
\qquad
(j',q_2)\in\{(z-w,q(z,w)):z,w\in A\},
\]
and the original \(1/(N_gN_h)\) factor depends on the two products \(j q_1\) and \(j'q_2\). It is not a weight on one matrix entry, not a product of two periodic one-entry weights, and not a fixed smooth profile. At the full-entry scale \(X=p^{2+o(1)}\), the arbitrary-one-entry and two-periodic-entry errors are at least \(p^{10/3-o(1)}\), again too large. The smooth theorem is not uniform for an arbitrary sparse set \(A\); smoothing \(1_A\) at unit scale would introduce derivative norms depending on \(|A|\).

## 5. Exact regression and next target

Added `check_carry_determinant_gcds` to `auxiliary/B09/test_conic_regression.py`. For \(p=11\), \(\kappa=2\), and \(A=\{1,\ldots,8\}\), it checks every four-distinct record satisfying the stated unit and divisibility conditions. The fixture has 168 records and verifies (1) and both equalities in (2) on every record; the maxima are \(|u|=5\), \(|v|=147\), and \(|t/p|=57\). The test was added in commit `8a1053c807bfe7c9aa2705be4107d3ca462ca7e8`; owner-branch CI has not yet run it.

The next target is a **weighted determinant estimate on the sparse pair image**
\[
\mathcal S_A=\{(x-y,q(x,y)):x,y\in A\},
\]
with the two copies of \(\mathcal S_A\) coupled by (1), the least-prime provenance retained, and the original row normalization \(1/(N_gN_h)\) attached. The general fixed-determinant theorem is a benchmark, not a closure. Any useful extension must exploit the pair image and its two primitive row gcds; it cannot treat the four matrix entries as independent box variables.


## 6. Cross-workstream specialization: B03's global full-lift norm

The carry digits above are exactly B03's full lift-pair labels on the original p-divisible record. In B03 notation, take
\[
(k,m)=(1,\alpha_0),\qquad
U=(kj-mj')/p=u,\qquad
V=(kh'-mh)/p=v.
\]
The direction is primitive and nonzero because \(p\nmid j j'\), and its height is \(O(p)=M^{O(1)}\). B03's exact identity \(kT=Uh-j'V\) becomes (1) with \(k=1\).

The support-integration global norm theorem therefore gives, for fixed \((p,t,\alpha_0,u,v)\), only \(M^{o(1)}\) physical completions **across all anchors**, except the separately paid \(u=0\), zero-norm component (whose total fixed-\(t\) cost is \(nM^{o(1)}\)). This is a global fibre statement for the sparse pair-image carry label; it is not a bound on the total number of labels or on the weighted sum over them.

Scope matters: this application is on the original \(p\mid t\) first-prime slice. It does not directly apply to B09's nonzero-level crossed conic \(t_+=\delta+pK\), \(\delta\ne0\), where \(p\) is a row modulus rather than a divisor. The next step is to derive the exact A04 switch map on the two original full labels and determine whether the B09 nonzero-level phase code is a bounded/subpower-degree image after adjoining the A02 fixed-outer code.

