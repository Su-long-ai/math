# Greedy integer columns remove the local curve loss in every fixed rank with independent short readings

**Proved: an absolute local bound on real integer inputs, a Diophantine alternative for arbitrary score progressions and a sharp spectral branch. Unrestricted scalar eighth moment OPEN.** The issue is not to count every bounded-degree curve in every short interval separately. When the full cubic can be read from integer labels which are all accurately quadratic on those actual inputs, even an exceptional low-degree curve cannot contain many of them.

## 1. A local integer-label theorem

Fix \(r\) and \(\eta>0\). Take distinct integers \(h\) with \(|h|\le M,\ M\ge2\). Suppose they have \(r\) **integer** labels \(Y_i(h)\), with

* \(h^3\) in the real linear span of \(1,h,h^2,Y_1,\ldots,Y_r\) on these inputs;
* fixed real polynomials \(P_i\) of degree at most two, with \(|Y_i(h)-P_i(h)|\le M^{-\eta}\) throughout.

Then the number of inputs is \(O_{r,\eta}(1)\). There is no condition on the heights of the labels, the linear combination, the degree-two coefficients, or the way in which labels were assigned. Fixed multiplicative constants in the errors cost only a reduction of \(\eta\) and a bounded initial range.

**Proof.** On a chosen set of \(s\) distinct inputs, order monomials \(h^a Y^{\boldsymbol b}\) by increasing \(a+3|\boldsymbol b|\) and, at equal weight, by **decreasing** \(|\boldsymbol b|\), with arbitrary remaining ties. Greedily retain a column of its \(s\) values exactly when linearly independent of the previous columns. This reaches \(s\) by the univariate Vandermonde. Every retained column has \(a\le2\): replacing a factor \(h^3\) by the supplied linear combination uses either smaller weight or the same weight with **more** label factors. This step need not use integral coefficients.

The determinant on the retained basis is a nonzero integer. It is unchanged on replacing *every* \(Y_i\) by \(Y_i-P_i(h)\): all terms other than the original column have strictly lower weight, hence their original evaluations are spanned by earlier retained columns. In these new columns every entry is at most \(M^{2-\eta|\boldsymbol b|}\) in absolute value. Fix \(B>6/\eta\). At most \(C=3\binom{\lceil B\rceil+r}{r}\) possible retained monomials have \(|\boldsymbol b|\le B\). For \(s=2C+2\), the determinant has magnitude at most
\[
                         s! M^{2s-\eta B(s-C)}=o(1).
\]
This contradicts integrality. A bounded range of \(M\) is harmless. The proof never assumes an entire prescribed Taylor matrix has full rank. In particular the conclusion goes **past** a local algebraic-curve alternative, when the independent-small-label hypothesis holds.

The same proof gives \(M^{o(1)}\) inputs when \(r=M^{o(1)}\), \(\eta\) fixed: then \(s=M^{o(1)}\) and \(s!\le M^{o(s)}\). One may allow \(\deg f=k\ge2\) instead by weight \(k\), exponents \(a<k\), and sufficiently large \(B\) depending on \(k,\eta\). We use only the cubic.

## 2. A rank-free-in-spirit short-direction test on actual score boxes

Let \(f\) be any fixed real cubic. If \(x\in[-M,M]\cap\mathbb Z\) satisfies
\[
       f(x)=a+\sum_i w_i z_i(x),\qquad z_i(x)\in[0,U_i]\cap\mathbb Z,\quad U_i\ge1,
\]
fix one representation per \(x\). Let \(1\le H\le M\). Suppose the real span of integer vectors \(\boldsymbol v\) for which some real \(t\) satisfies
\[
        |t|H^3+\sum_i U_i|v_i-tw_i|\le M^{-\eta}                  \tag{1}
\]
contains the vector \(\boldsymbol w\). Then the total number of these inputs is
\[
                           O_{r,\eta,f}(1+M/H).                  \tag{2}
\]
It is enough to span the score direction, not necessarily the entire address space. Indeed split into intervals of length \(H\) and take \(h=x-x_0\) with integer left endpoint. At most \(r\) independent labels \(\boldsymbol v\cdot\boldsymbol z\) suffice. Subtract \(t\) times the quadratic Taylor polynomial of \(f(x_0+h)-a\). The residual is bounded by \(O_f(M^{-\eta})\) by (1), and the exact span condition recovers \(h^3\) modulo quadratics. Apply §1. Constant \(f(x)\) on the selected inputs is trivial. This works even for real, nonproper presentations. In growing rank \(M^{o(1)}\), use \(M^{o(1)}(1+M/H)\).

For clarity here is the concrete rank-two obstruction, with \(b,c\) the two strides, lengths \(U,V\), \(c\ne0\). Use the planar lattice of vectors
\[
    \big(U(p-b q/c),\,q H^3/|c|\big),\qquad p,q\in\mathbb Z .
\]
Its determinant is \(U H^3/|c|\). If there are two independent vectors of Euclidean lengths \(\le M^{-\eta}/2\), (1) holds with \(t=q/c\) for their two integer coefficient pairs. Otherwise a nonzero pair satisfies
\[
                  |q|\ll M^\eta U,\qquad |pc-bq|\ll M^\eta H^3.       \tag{3}
\]
Indeed for a shortest nonzero vector of length \(\ell\), choose a complementary basis vector and reduce its projection along the first to length at most \(\ell/2\). The perpendicular component has length \(\det/\ell\), so the reduced vector has length at most \(2\det/\ell\) since it is no shorter than the first. This proves (3) without any generic-direction claim. If \(|c|/U\gg M^{2\eta+\epsilon}H^3\), then \(q\ne0\), and all pairs obeying (3) are proportional by the integer determinant \(p q'-p' q\). Thus failure of (2) forces **one common early primitive direction** \((q,-p)\) with a genuinely small signed physical score, not a different direction for each local curve. This is only a necessary condition; it does not count the stock parallel to that direction. When \(|c|V\ge|b|U\) and \(|c|\gg M^\eta H^3\) it also gives \(|p|\ll M^\eta V\).

For instance take \(M\asymp n^2,\ UV\le n^{3-\delta},\ |c|V\gg n^6,\ H=n^{1+\kappa}\) and \(3\kappa+4\eta<\delta\). Then either (2) saves a fixed power below \(n\), or (3) is a common exceptional direction with the uniqueness just stated. This treats two unrestricted strides, unlike the [physical-row receiver](original-sharp-physical-row-cubic-occupancy.md), but leaves such directions unpaid. Merely finding a short integer linear combination in a *different* presentation does not remove the obstruction.

## 3. Every offset of a true frequency progression, every real step

Let \(f\in\mathbb Z[x]\) be fixed cubic, \(F(\theta)=\sum_{x\in A}e(f(x)\theta)\), \(A\subset[-M,M]\cap\mathbb Z,\ n=|A|\). For a real step \(\alpha\), take two linearly independent integer pairs \((p_i,q_i)\) such that
\[
       |q_i\alpha-p_i| H^3+|q_i|/J\le M^{-\eta},\qquad i=1,2.       \tag{4}
\]
Here \(J\ge1\) is the frequency progression length, and \(1\le H\le M\) the raw window. Then **every** circle interval of length \(1/J\) contains \(\alpha f(x)\bmod1\) from at most \(O_{f,\eta}(1+M/H)\) true integer inputs. Choose integer \(k_x\) with \(|\alpha f(x)-\beta-k_x|\le1/J\), \(\beta\) the center of a lift of the interval. The labels \(Y_i=q_i k_x-p_i f(x)\) recover \(f(x)\) exactly over the reals by independence. On each raw window subtract the quadratic Taylor polynomial of \((q_i\alpha-p_i) f(x)-q_i\beta\); (4) bounds the remainder. Thus §1 applies. In particular for every offset \(s\),
\[
          \sum_{j=1}^J |F(s+j\alpha)|^2
              \ll_{f,\eta} J n(1+M/H).                            \tag{5}
\]
Use the same positive triangular majorant as [the physical-row proof, §4](original-sharp-physical-row-cubic-occupancy.md): for fixed \(x\), sort the actual \(y\)'s by arcs of length \(1/J\) for \(\alpha(f(y)-f(x))\), and sum the inverse-square kernel decay. There is no replacement of real displacements by finite-field names.

A simple sufficient condition for (4), allowing arbitrarily small losses, is a convergent of \(\alpha\) with denominator
\(J M^{-2\tau}\le d\le J M^{-\tau}\), for fixed small \(\tau>0\), \(M^{4\tau}\le J\le M^3\). Use this convergent and its predecessor. Both errors are at most \(1/d\), so \(H=J^{1/3}M^{-\tau}\) gives (4) for \(\eta=\tau/2\) and \(M\) large. This includes terminal convergents in the stated range. In the opposite direction, if a circle interval contains more than the §1 bound times the number of windows, (4) must fail. Applying the same two-dimensional lattice argument with determinant \(H^3/J\) gives some nonzero integer pair
\[
             |q|\ll M^\eta H^3,\qquad |q\alpha-p|\ll M^\eta/J .     \tag{6}
\]
For \(J\gg M^{2\eta+\epsilon}H^3\) this is a **single rational direction**, independent of the window and center. There can be highly non-generic steps: for \(\alpha=0\) the raw cap \(M/J^{1/3}\) would plainly be false. This is not a theorem that all step sizes have a convergent in the band.

**Actual scalar conclusion.** Suppose a dyad \(V_0\le |F|\le2V_0\) of measure \(\mu>0\) has \(\mu V_0^8\ge T_8/M^{o(1)}\), and a subpower fraction of it is covered by the \(O_f(M^{-3})\) neighborhoods of \(s+j\alpha\), \(1\le j\le J\), where \(J\le M^{o(1)}\mu M^3\). Then \(J\gg\mu M^3/M^{o(1)}\). If (4) is available at \(H\ge J^{1/3}M^{-\tau}\) with \(J\le M^3\), integration of (5) in the common offset gives
\[
          V_0^2\le M^{o(1)} M^\tau n\,\mu^{-1/3},
 \qquad  T_8\ll M^{3\tau+o(1)} n^3 V_0^2\le M^{3\tau+o(1)} n^5 .
\]
The constants may depend on \(\eta,\tau\). Thus a putative fixed-power excess with this *actual* progression supply forces a large continued-fraction jump at the relevant scale, not just a count of unspecified angles. For arbitrary \(\tau\) one chooses it sufficiently small compared with the fixed excess in the \(M\)-exponent. A terminal rational denominator \(d<J M^{-2\tau}\) instead gives at most \(d\) distinct sites, contradicting this positive supply since their union has measure \(O_f(d/M^3)\). For an irrational or a longer expansion, absence of a convergent in the stated band forces an actual adjacent-denominator jump across it. No such supply or exclusion of all jumps is claimed. The same proof works for a bounded number of comparable progressions by keeping one with a subpower fraction.

The weighted greedy order in §1 is prompted by [the saturated Taylor basis](https://github.com/Su-long-ai/math/blob/1b14817d/notes/original-saturated-taylor-score-box-curve.md). That determinant gets small volume even if one true label is large, and then supplies a local algebraic relation. Here the new gain is that with **independent individually small readings**, the greedy minor contradicts even arbitrary dependencies on the finite table, so no summation over the local curves is needed. Both are conditional mechanisms; neither supplies a new prime, a new near-unit peak, or an absolute upper on the unrestricted sparse main term.
