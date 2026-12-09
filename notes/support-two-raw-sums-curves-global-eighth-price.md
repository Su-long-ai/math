# A sharp actual curve cut in the two raw signed pair sums

**Unrestricted cubic eighth moment OPEN.** This is a direct integer count, with no chosen modulus or joint-character hypothesis. In a true nonzero cubic score level, an arbitrary bounded-degree relation between the two *raw* signed sums of a physical pairing prices the whole selected roster at the first-power root scale. Consequently an arbitrary nonzero bounded-degree relation in the four raw sums of two matched quartets costs \(M^\epsilon n^5\), with coefficients permitted to depend on the true level. This is different from fixing the scalar \(s^3+t^3\) or a band of that scalar in [pair-sum-norm-bands](https://github.com/Su-long-ai/math/blob/main/notes/pair-sum-norm-bands.md).

## Projection and uniform bounded-degree recovery

Let \(f(x)=x^3+\kappa x\) with fixed integral \(\kappa\); the same proof works for a fixed odd cubic with nonzero leading coefficient, changing fixed constants. The four true signed slots \(z_i\), in signed copies of an integer palette \(A\subset[-M,M]\), \(n=|A|\), satisfy \(\sum_i f(z_i)=C\ne0\). Use any one of the three literal pairings. Denote its signed raw pair sums by \(s,t\), and its signed within-pair differences by \(u,v\). We claim for any nonzero polynomial \(F(s,t)\) of total degree \(D\ge1\) with **arbitrary complex coefficients**,
\[
 \#\{\text{actual level }C\text{ rows with }F(s,t)=0\}
                  \ll_{\epsilon,\kappa} M^\epsilon(Dn+D^2).            \tag{1}
\]
All multiplicities are actual ordered complete quartets, not just their integer projection.

At fixed \(C\) the branch on which one true binary pair score is zero costs \(Ln\), \(L=M^{o(1)}\): the other score is the nonzero fixed \(C\), hence divisor-many pairs, and the zero-score pair has at most \(3n\) choices. This deals also with \(s=0\) or \(t=0\) by oddness. The resonant branch
\[
                 D_0(s,t):=s^3+t^3+4\kappa(s+t)=4C
\]
costs \(Ln\) too. The nonzero integer \(s+t\) divides \(4C\); given it the product \(st\) is read from the identity \(D_0=(s+t)((s+t)^2-3st+4\kappa)\), hence there are divisor-many actual \((s,t)\). For any fixed sum pair choose an actual head on one pair, giving its whole chord; the other true score has divisor-many completions by the previous nonzero pretrim. In addition a **fixed individual** raw sum \(s\) or \(t\) costs \(Ln\) by choosing one head of that pair and paying the complementary exact binary score. This does not presume any uniform divisor bound for an arbitrary fixed whole ordinary defect.

Outside the resonance and zero-sum cuts, a given exact \((s,t)\) has \(L\) physical lifts, since
\[
                3s u^2+3t v^2=4C-D_0(s,t)\ne0
\]
is a fixed nonzero quadratic norm of polynomial height, with the standard uniform ideal/unit (or split factor) bound in the linked note. This remains valid for either sign of \(st\). In particular, summing over the geometric irreducible components of \(F=0\) of degree above \(d_0=d_0(\epsilon)\), the integer point bound [Binyamini–Cluckers–Novikov, Theorem 2, equation (27)](https://arxiv.org/pdf/2302.04209#page=7), at height \(2M\), and the \(L\) lifts give \(O_\epsilon(M^\epsilon D^2)\) after taking \(d_0\) sufficiently large. This uses \(\sum d_i^2\le D^2\). Non-\(\mathbb Q\) components with rational points on conjugate intersections are also bounded in that theorem. Constants in this part are independent of the input coefficients.

For a remaining geometric irreducible component of degree \(d\le d_0\), at most \(d^2\) rational projected points cost \(O_{d_0}(L)\) off resonance. Otherwise the component has a **primitive integral defining polynomial of height \(M^{O_{d_0}(1)}\)**. Indeed select more than \(d^2\) distinct actual projected points. The rational evaluation matrix at degree \(\le d\) has a nonzero kernel because its complex kernel does; any nonzero kernel polynomial shares the geometric component by Bézout. Its degree forces a scalar multiple. Bounded minors of this integer matrix give the required height. No coefficient-height assertion is made for a boundlessly chosen polynomial which is not isolated by true points.

## The one-head resultant pays each remaining component

Write \(F_0(s,t)\) for one such small-height irreducible component. Horizontal and vertical components fix an individual sum and were paid above. In all other cases \(F_0(s,0)\) is a nonzero polynomial (otherwise the component is \(t=0\)). Fix an actual signed head \(x\) of the \(s\)-pair and set \(\Phi_x(s)=f(x)+f(s-x)\). On a true row,
\[
                 t\mid \Phi_x(s)-C,\qquad t\mid F_0(s,0).
\]
The first is exact because the complementary score is \(f(z)+f(t-z)\), divisible by \(t\) for the odd cubic; the second follows from actual \(F_0(s,t)=0\) over the integers. Hence \(t\) divides the ordinary integer resultant
\[
                     \mathcal N_x=\operatorname{Res}_s(\Phi_x(s)-C,F_0(s,0))
\]
by polynomial Bézout. A nonzero constant \(F_0(s,0)\) can simply be used directly. For each root \(s_0\) of \(F_0(s,0)\), \(s_0=0\) gives \(\Phi_x(0)=0\ne C\); for \(s_0\ne0\) the condition \(\Phi_x(s_0)=C\) is genuinely quadratic in \(x\), with leading coefficient \(3s_0\) for the monic cubic. Thus at most \(2d\) actual signed heads have zero resultant. Each such head costs \(Ln\) by exposing its true mate and using the fixed nonzero complementary chord. At every other head \(\mathcal N_x\ne0\) has height \(M^{O_{d_0}(1)}\); choose its nonzero signed divisor \(t\) in \(L\) ways. The polynomial \(F_0(s,t)\) does not vanish identically in \(s\) for this fixed \(t\), since that would give a horizontal factor. Choose one of its at most \(d\) roots \(s\), recover the first mate \(s-x\), then use the complementary exact score to lift its actual pair. This pays \(Ln\) per low-degree component. Summing all components and the earlier cuts proves (1).

## An original eight-root polynomial forecast veto

At each exact nonzero \(C\) one may specify **any** nonzero polynomial of degree at most \(D\)
\[
                 G_C(s_E,t_E,s_F,t_F)
\]
on the raw signed sums of two true four-root records of common \(C\); the chosen physical pairing can differ on the two sides. Then the original complete eight-root count on \(G_C=0\), with arbitrary further nonnegative weights bounded by their usual physical product weights, is
\[
                    \ll_{\epsilon,\kappa}M^\epsilon (Dn+D^2)n^4.      \tag{2}
\]
Fix the first actual row. A nonzero target specialization is paid by (1). If it is identically zero, a nonzero coefficient polynomial of \(G_C\) in the target variables gives an instance of (1) on the source sums instead; multiply by the whole actual opposite mass \(m_C\). Summing uses \(\sum_Cm_C\le n^4\). The same count therefore holds for a target relation chosen arbitrarily from the **entire** true first row and \(C\), provided it is nonzero as a polynomial after that choice. In that version there is no identically-zero exception unless it is allowed explicitly, in which case this argument needs a source condition. A finite union of pairings or charts causes only a constant factor. Neither side needs a supplied prime name or a small modulus.

In particular all three true projections to their pair-sum planes must be dominant on any truly thick bounded-degree surviving carrier of the same-surface theorem, after removing the finitely named low-dimensional exceptions at their actual total degree cost. This is not a proof that a polynomial relation of this sort must occur in an arbitrary excess. For \(D=n^{o(1)}\), (2) is the target fifth power on the supplied subclass; for growing \(D\), retain the displayed cost.

[Exact physical regression](https://github.com/Su-long-ai/math/blob/06433ceddc92a0efbb4b42c1f43f067958e61bd2/experiments/support-two-raw-sums-curve-resultant.js): eight proper pure-cube rows in the \([1,32]\) scan have the true nonzero level \(C=-4808\) and signed raw sums satisfying \(s^2-26s+670+17t=0\). The actual negative signed sums divide their one-head pre-read resultants; the separate \(s_0=5,C=65\) check exhibits exactly the two possible exceptional heads \(1,4\).
