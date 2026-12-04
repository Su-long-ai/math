# Exact full-checkerboard algebraic score curves cost the fifth-power scale

The [native score-curve receiver](https://github.com/Su-long-ai/math/blob/6e4b9e2114a6982384ea2d514aecc8526a7470c1/notes/support-native-score-curve-forecasts.md) required equal scores on the two ports modulo the measuring prime. The **absolute** receiver actually works for the original **full** additive checkerboard and literal multiplicative ratio over characteristic zero, or at any good prime with globally raw-injective physical input, regardless of whether the measuring prime divides the old exact common scalar \(t\). It gives \(O_D(Ln)\) genuine target rows per whole source row for any supplied degree-\(D\) algebraic curve in the three exact coordinates \((h,\mathcal H,V)\), where \(h\) is the target upper score. It does not supply such a curve, give a positive mass at an independent modulus, or turn a zero/pole phase into a unit. The unrestricted scalar eighth remains open.

## Same eight roots, including the genuine vertical terms

Work over \(K\) algebraically closed of characteristic zero or \(>3\). Let two original rows \(E=(a,b),F=(c,d)\) have the same fixed \(t=D(a)-D(b)=D(c)-D(d)\), with actual scores \(g,g-t,h,h-t\). Source gaps are \(j,k\), target gaps are \(r,s\), and target sums are \(u,v\). Work on the live chart with both original vertical and horizontal denominators nonzero, all score aliases of the old zero factors excluded, and all physical exact chord scores nonzero. The literal additive and multiplicative words, with the original orientations, are
\[
 \mathcal H=(g-h)\left(\frac r{j-r}+\frac k{k-s}\right)
      +\frac{tk}{k-j}+\frac{tr}{s-r},\qquad
 V=\frac{\varphi(a,c)\varphi(b,d)}{\varphi(a,b)\varphi(c,d)} .
 \tag{1}
\]
The two vertical additive terms in (1) are not replaced by row constants that would vary in the target gap unnoticed. The target squares are
\(3ru^2=4h-r^3-4\kappa r\) and \(3sv^2=4(h-t)-s^3-4\kappa s\).
For the target vertical factor let \(U=f(d_{\rm head})-f(c_{\rm head})\), \(W=f(d_{\rm tail})-f(c_{\rm tail})=U+t\), and let \(\delta_\pm=((v-u)\pm(s-r))/2\) be the actual head and tail displacements. Then its literal numerator is \(U\{r(h-t)/s-sh/r\}\), and its literal denominator is
\[
 B=U\frac{(s-r)(v-u)}{\delta_+\delta_-}
       +t\frac{\delta_+}{\delta_-}.
 \tag{2}
\]
Thus \(t\) is an actual scalar, not an auxiliary Walsh/field variable.

The case \(t=0\) **in the measuring field** was proved in the preceding receiver. For all other cases, on an irreducible forecast curve nonconstant over \(h\), consider any component of the incidence dominating \((r,h)\). The actual fibres there are finite (the additive condition in (1) is rational of degree at most two in \(s\), with distinct poles \(k,r\) and nonzero residues; then use the square equations). Take any place over \(h=\infty\), over \(K(r)\). For a generic \(r\), \(s\) can neither tend to 0 nor to infinity: on those possibilities the scaled horizontal additive part would have a nonconstant rational limit in \(r\), while the vertical part tends to zero after division by \(h\). If \(s_0\ne r\), it either tends to \(k\) when \(\mathcal H/h\) has a pole, or satisfies the same nondegenerate Möbius formula (3) of the preceding receiver when \(\mathcal H/h\) has a finite constant residue. This \(s_0\) is never an identically constant multiple of \(r\), including \(-r\). In particular \(U\) has order \(3/2\), with no cancellation of the cubes of the two distinct leading endpoints: such cancellation would require a constant cube-root scaling between \(u\) and \(v\), and hence between \(r\) and \(s_0\). Both \(\delta_\pm\) have order \(1/2\). The second term of \(B/U\) in (2) is one full power of \(h\) lower than the first. Then the exact leading coefficient (4) of the preceding receiver applies unchanged and is not in \(K(r)\).

## The new collision branch \(s\to r\)

Write \(s-r\asymp h^{-d}\). At \(s\to r\), the horizontal leading scale in (1) is \(h\) with a nonconstant rational coefficient; this can only be matched when \(d=1\) if \(\mathcal H/h\) has a finite residue, or \(d>1\) if it has a pole (fractional \(d\) is permitted for a general algebraic curve). For \(d=1\) set \(C=\overline{h(s-r)}\). If \(\lambda=\overline{\mathcal H/h}\in K\), (1) gives
\[
 C=\frac{tr}{L(r)},\qquad
 L(r)=\lambda+\frac r{j-r}+\frac k{k-r}.
\]
The two distinct poles \(j,k\) show \(L\) is nonconstant. For \(d>1\) set \(C=0\) in the leading formulas below. In either case \(t+C/r,\ t+2C/r,\ t+2C/(3r)\) are nonzero as functions at generic \(r\).

Let \(a_0=\overline{u/\sqrt h}\), so \(a_0^2=4/(3r)\). If the square roots \(u,v\) have the **same** leading sign, their difference has leading term \(-a_0(t+C/r)/(2\sqrt h)\), by the exact two square equations, and
\[
 U\sim-\frac{3a_0^3(t+C/r)}{16}\sqrt h,\qquad
 B\sim t+2C/r,\qquad N/U\sim -t-2C/r .
\]
In fact \((s-r)(v-u)/(\delta_+\delta_-)\sim 4(s-r)/(v-u)\), and the term \(t\,\delta_+/\delta_-\) in (2) tends \(t\). If \(d>1\), use this same computation with the \(U\)-weighted first term tending 0. Thus the vertical \(\varphi(c,d)\) has order \(1/2\), while both horizontals have order \(3/2\); \(V\) has order \(5/2\) with leading coefficient \(a_0^3\) times a nonzero rational function of \(r\) over \(K\).

If the leading signs are **opposite**, \(v-u\sim-2a_0\sqrt h\), and
\[
 U\sim-\frac{a_0^3}{4} h^{3/2},\qquad
 B\sim t+2C/(3r),\qquad N/U\sim -t-2C/r .
\]
The vertical now has order \(3/2\), yielding order \(3/2\) for \(V\), again with leading coefficient \(a_0^3\) times a nonzero rational function of \(r\). In both cases that coefficient is outside \(K(r)\). On the univariate forecast curve with \(\sqrt h\) adjoined, however, the leading residue of \(V/h^{5/2}\) or \(V/h^{3/2}\) must be in \(K\). This is the required contradiction, without any genus, ramification or curve-height restriction.

A constant-\(h\) component is directly paid by the true upper chord score, the old \(t\), and a free original endpoint (if measuring the score natively, use ambient injection; over characteristic zero the cubic has at most three candidate roots). On every nonpoint incidence component a genuine target raw coordinate is nonconstant, so slicing among its \(n\) permitted values gives \(O_D(n)\) by bounded-degree Bezout and raw injection; constant-score lifts may cost \(L\). Over characteristic zero this uses actual integers without any modulus or coefficient-height cost. The global exact count after exposing the at most \(n^4\) actual whole source rows is at most \(O_D(Ln^5)\) per permitted menu entry. At an independent finite prime the per-cohort claim requires the true residue-to-root injection; summing independently chosen prime names must be paid separately.

[Symbolic regression](../experiments/check_support_full_score_curve_resonance.py) checks the two signs' exact polar limits in the unreplaced physical formulas and the two rational poles in \(L(r)\). No source of sufficiently few such exact score curves has yet been proved on the positive excess.
