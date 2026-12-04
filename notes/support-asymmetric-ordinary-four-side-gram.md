# Four true ordinary sides and two cubic marks on the original rectangle

The unrestricted cubic eighth moment remains **open**. These are genuine positive suppliers, not uniform counts for a marked cell and not nonprincipal spectral lower bounds. In particular they do not give the names of the marks or an integer-gap menu before the physical witnesses are selected.

This extends the original own-ordinary-prime source [fbecf816](https://github.com/Su-long-ai/math/blob/fbecf8164130ebea01ffd37331a7fb9a8231a23d/notes/original-both-ordinary-marks-and-shared-cubic-axis.md). Putting a vector of whole-row tags into a second Cauchy square would only match the same tag at both shores. Instead, test two **different chord feature matrices** on constant pullbacks, then retain all their separately marked entries.

## 1. Statement and scales

Let \(n=|A|\), with polynomial height \(M\le n^{O(1)}\), in the actual strict one-sign injective sector of the fixed depressed cubic \(f(z)=z^3+\kappa z\). Write \(L=M^{o(1)}\) (arbitrarily small fixed-power losses suffice), \(d(e)=x-y\) and \(g(e)=f(x)-f(y)\) for a true directed nonzero chord \(e=(x,y)\). Suppose the original count is at least \(n^{5+\delta-o(1)}\), \(0<\delta<1\). Keep ordered rows \((e,i),(b,j)\) of the same true nonzero increment
\[
 t=g(e)-g(i)=g(b)-g(j), \qquad s=g(e)-g(b)=g(i)-g(j)\ne0,
\]
and set \(m=d(e)-d(i)\), \(m'=d(b)-d(j)\), \(u=d(e)-d(b)\), \(v=d(i)-d(j)\). All four ordinary integers are nonzero; \(m-m'=u-v\).

Take fixed positive exponents \(2\beta<\delta,\ \beta+\sigma<\delta,\ \theta+\gamma_0+\gamma_1<\delta\). At least \(n^{5+\delta-o(1)}\) original records satisfy the following on the **same eight physical roots**:
\[
\begin{array}{lll}
 p\mid m,\ p'\mid m', & p,p'\asymp n^{1+\beta}, & \ell\mid t,\ \ell\asymp n^\sigma,\\
 r_0\mid u,\ r_1\mid v, & r_i\asymp n^{\gamma_i}, & Q\mid s,\ Q\asymp n^{1+\theta}.
\end{array}
\]
Each row's four roots are individually raw/score isolated up to sign in the entire original \(A\) at its **own** \(p\) or \(p'\); all eight are isolated at the actual \(Q\). The two horizontal ordinary banks can be disjoint, so \(r_0\ne r_1\); the vertical \(p,p'\) need not be equal or different. Banks of asymptotically different sizes, or fixed disjoint proportional subintervals of a shared size, suffice. A bounded number of small-prime factors for each \(r_i\), with the stated scale for their product, also works (use boxes of tuples of disjoint prescribed prime banks). Label multiplicities are subpower. Once paid, the usual eighth-count privacy removals transfer without new label loss.

An alternative source has **three** superlinear ordinary marks and no large transverse cubic mark: omit \(Q\) from the horizontal score features and take \(r_0\asymp n^{1+\theta}\), \(r_1\asymp n^{\gamma_1}\) with \(\theta+\gamma_1<\delta\). Keeping all labels on the same original records, the analogous bounds below now give \(r_0\mid u\) with \(u\ne0\). There is no cubic transverse prime in that version. One may instead require ambient raw/score isolation of all eight roots at its large ordinary r_0 by moving r_0 to the outer bank, applying the same exact reciprocal equalization, and using only its ordinary residue in the upper feature. These are two alternative sources, not their asserted intersection.

## 2. Exact constant tests for the asymmetric Gram

Pick an original band \(I\) of measure \(\mu\) and amplitude \(|\sum_{x\in A}e(\alpha f(x))|\asymp\lambda n\), with \(\mu\lambda^8n^8\ge n^{5+\delta-o(1)}\). The binary divisor fourth moment gives \(\lambda^4 n^4\ge n^{3+\delta-o(1)}\); thus \(C(\alpha)=\sum_e e(\alpha g(e))=|F(\alpha)|^2-n\) has \(|C|\gg\lambda^2 n^2\) on \(I\).

At each \(p\) use the true chord raw/score isolation mask underlying fbecf816. At each fixed \(Q\) use the analogous mask in the *same full ambient \(A\)*. For any one chord, independently at the two scales at most \(Ln\) candidates are excluded by signed raw/score differences (the strict positive tail prevents exact signed aliases). There are \(P/L\), \(X/L\) candidates respectively, \(P=n^{1+\beta}\), \(X=n^{1+\theta}\). Choose deterministic weights \(w_{p,e},z_{Q,e}\in[0,1]\), vanishing when unusable, so
\[
 \sum_p \frac{w_{p,e}}p=c_P,\qquad \sum_Q\frac{z_{Q,e}}Q=c_Q,
 \qquad c_P,c_Q\ge L^{-1}
\]
independently of \(e\). For example use a common lower bound on the reciprocal mass of usable primes and take its ratio to that mass at every usable prime. Nothing is changed in the integral score or the root dictionary.

For each \(Q\), form the vertical feature matrix \(A_Q\) with one row for each \((p,\ell,d\bmod p,g\bmod\ell)\) and entries \(w_{p,e}z_{Q,e}\) if the true chord \(e\) belongs to the feature, zero otherwise. Thus the nonnegative matrix \(K_Q=A_Q^*A_Q\) imposes \(p\mid d(e)-d(i)\) and \(\ell\mid g(e)-g(i)\) on each individual row, with both chords genuinely usable at \(p,Q\). Put \(D_\alpha=\operatorname{diag}_e e(\alpha g(e))\). The horizontal feature matrix \(B_{0,Q}\) groups each actual chord separately by \((r_0,d\bmod r_0,g\bmod Q)\); \(B_1\) groups by \((r_1,d\bmod r_1)\). These two matrices have \(0/1\) entries and *do not compare two raw roots within one record*. Let \(v_0\) have coefficient \(1/(r_0Q)\) at each of its features, \(v_1\) coefficient \(1/r_1\). They pull back to the constant vectors
\[
 B_{0,Q}^*v_0=(c_0/Q){\bf1},\quad B_1^*v_1=c_1{\bf1},
 \qquad \|v_0\|^2=c_0/Q,\quad \|v_1\|^2=c_1,\qquad c_i=\sum_{r_i}1/r_i\ge L^{-1}.
\]
Features here include unoccupied residue cells, harmless in the norm calculation.

In the Fourier coefficients of \(B_{0,Q}D_\alpha^*K_QD_\alpha B_1^*\) now delete each individual row with \(t=0\) or \(m=0\), yielding \(G_Q^\star(\alpha)\). This is a genuine coefficient mask, not a PSD assertion after deletion. For brevity take Fourier frequency \(g(i)-g(e)=-t\). The above constant vectors give *exactly*
\[
 v_0^* G_Q^\star v_1=(c_0c_1/Q)W_Q^\star(\alpha),\quad
 \|G_Q^\star\|_{\mathrm{HS}}^2\ge(c_0c_1/Q)|W_Q^\star(\alpha)|^2,       \tag{A}
\]
where \(W_Q^\star\) is the Fourier polynomial of all such retained vertical rows. In particular the loss is determined by the one horizontal cubic modulus, not by a second ordinary Cauchy applied to its selected pair mask.

## 3. Why the original band still pays the exact deletions

Before deletion \(W_Q=\|A_QD_\alpha{\bf1}\|^2\ge0\). For one \(p,\ell\), Cauchy on its residue features gives a lower bound equal to the squared masked chord sum divided by \(p\ell\). Sum with reciprocal \(Q\)-weight and apply Jensen on \(p,\ell,Q\) using the two exact mask equalizations; on \(I\) this gives
\[
 \sum_Q Q^{-1} W_Q(\alpha)\gg L^{-1}|C(\alpha)|^2.
\]
The \(t=0\) terms give a constant at most \(LP n^{\sigma} n^2\) in this reciprocal sum: fixed nonzero exact chord score has at most \(L\) physical lifts. This is smaller by a power on \(I\), by \(\beta+\sigma<\delta\). For \(m=0,t\ne0\), the exact and coefficient-free foliation is \(t=3(a-b)(a-x)(b+x)\) for \(e=(a,b),i=(x,y)\), \(y=b+x-a\). Its nonzero fixed \(t\) fibre has at most \(L\) full true rows, and the total such rows is \(O(n^3)\). A nonzero \(t\) attaches at most \(L\) choices of \(\ell\), even before summing the two pairs. Therefore the squared full-circle \(L^2\) norm of this reciprocal-averaged \(m=0,t\ne0\) polynomial is at most \(LP^2 n^3\) (the ordinary \(p\) labels are free here). By Cauchy on \(I\), it costs at most \(L\sqrt\mu P n^{3/2}=o(\mu\lambda^4 n^4/L)\) in the integral, as \(2\beta<\delta\). This proves a positive integrated band lower for \(\sum_Q W_Q^\star/Q\). On the product primary measure \(1_I(\alpha)d\alpha\) times reciprocal bank mass, Cauchy and (A), then full-circle Parseval, give
\[
 \sum_Q\sum_{t\ne0}\|\widehat G_Q^\star(-t)\|_{\mathrm{HS}}^2
    \ge L^{-1}\mu\lambda^8 n^8 .
\]
All entries of each Fourier-coefficient matrix are nonnegative real sums over physical rows. For each \(t,Q\) and each entry, Cauchy over the \(L\) possible \(\ell\mid t\) forces the **same** \(\ell\) on the two squared rows at cost \(L\) only. Keep the two \(p\) labels independent. The upper horizontal feature gives \(r_0\mid u\) and \(Q\mid s\), the lower feature gives \(r_1\mid v\); the latter is a different feature, not a whole-row label. The exact \(t\) equality implies \(Q\mid g(i)-g(j)\) too, without adding another freely named \(Q\).

## 4. Exact horizontal diagonals and attachment

* If \(s=0\), a true first row fixes the two complementary exact nonzero chord scores and hence the other full row at only \(L\) lifts. The vertical \(m,m',t\) are already nonzero in every used coefficient. Thus even charging both small horizontal banks and the one large \(Q\) for free costs at most \(L n^4 R_0 R_1 X\), negligible since \(\theta+\gamma_0+\gamma_1<\delta\).
* At \(s\ne0\), if \(u=0\), reverse the foliation into the horizontal view \((e,b),(i,j)\). The zero-ordinary row has only \(L\) actual completions for any given \(s\). Summing with its companion costs \(Ln^4\); when both \(u=v=0\) it costs \(Ln^3\). All other labels attach to nonzero integers. The singly-zero and doubly-zero costs are at most \(Ln^4(R_0+R_1)\) and \(Ln^3R_0R_1\), respectively. The same handles \(v=0\).
* In the no-large-cubic-\(Q\) alternative simply omit the outer \(Q\) and its mask, use an ordinary \(B_0\) with \(R_0=n^{1+\theta}\), and set the \(Q\) factor to one in (A). The \(s=0\) cost is \(Ln^4 R_0R_1\); the exact horizontal zero costs obey the same formulas. These are negligible when \(\theta+\gamma_1<\delta\). In neither version was a joint two-large horizontal modulus budget supplied for free.
* Afterwards all labels divide actual nonzero polynomial-height integers. All received marked pairs have multiplicity at most \(L\), and each nonnegative individual product weight is at most \(1\). In the bank-product variant each ordered tuple of factors has at most \(L\) attachments, reciprocal tuple mass is a product of reciprocal bank masses, and free tuple counts are at most the products of their quoted scales. No step changes the Fourier normalization.

The output is a new positive **four-ordinary-side** arithmetic input on actual opposite quartets. At \(M\asymp n^2\) the two original ordinary cofactors still have size \(O(n^{1-\beta})\). The first source gives independent small divisors of the *two opposite matching differences*, not residues of opposite actual gap products modulo enough primes to read those products. The second gives a third large prime hitting a third genuine ordinary code. The cycle equation \(m-m'=u-v\), by itself, does not give any one omitted integer code at bounded or \(O(n)\)-total cost.

[Regression](../experiments/support-asymmetric-ordinary-four-side-gram.js): the original large-axis fixture already has \(u=-337\) and \(v=59\), giving two genuine distinct extra horizontal marks on the very same eight roots. A separate small-box regression enumerates the sparse Fourier matrix and compares its physical pairing expansion to direct quartets, verifies the constant-vector contraction mode by mode with exact integer normalization, and checks the \(\ell\)-synchronization Cauchy bound and the masks. Neither fixture is evidence of an asymptotic counterexample.
