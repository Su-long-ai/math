# Same opposing curvature prime: a global repeated-root price and the original centered selector

**Unrestricted E8 is OPEN.** The repeated-root bound below holds for every fixed depressed cubic. In the pure-cube [group-sum curvature selector](https://github.com/Su-long-ai/math/blob/e4ae2a8c2e7303646df09fca097d0724e4acbf8a/notes/support-four-side-group-sum-curvature-selector.md) it permits the same actual superlinear curvature prime on both opposing sides. Its explicit exterior normalization must be retained. We do *not* preserve the additional superlinear crossing prime or claim a closing global signed upper.

## 1. The actual sampled shores and allowed weights

Let \(A\subset[1,M]\cap\mathbb Z\), \(|A|=n\); write \(L\) for a potentially changing \(M^{o(1)}\) factor. Fix \(f(z)=z^3+\kappa z\), with fixed integral \(\kappa\) (a fixed rational cubic can first be put into its fixed integral depressed coordinates). For a true directed chord \(P=(x,y)\), use
\[
 g(P)=f(x)-f(y),\quad N(P)=x^2+xy+y^2+\kappa,\quad c(P)=N(P)/(y-x).
\]
The live chords below have nonzero scores; original extraction removes zero-score chord holes. One true shore is \(U=(P,Z)\), with its four raw roots distinct and an actual prime \(h\asymp H=n^{1+\gamma}\) for which:
* all actual roots used in that shore belong to the subdictionary of roots uniquely represented modulo \(h\) in the full \(A\);
* both true denominators are \(h\)-units, and \(c(P)\equiv c(Z)\bmod h\) with \(c(P)\ne c(Z)\) as rationals;
* its true exact \(s=g(P)-g(Z)\ne0\) has the independent marker \(q\mid s\), \(q\asymp Q\).

Shore weights are in \([0,1]\), and a partner \(U'=(R,W)\) has the *same* true \((s,q,h)\). Only finitely many prime names (or \(L\) if counted with divisor choices) attach to a fixed live shore: \(h\) divides the nonzero cleared difference and \(q\) divides \(s\); both integers have polynomial height. To handle repeated roots across the two shores, first use a global independent four-colouring of the raw dictionary, retaining one prescribed colour in each of the four shore slots. This is an early unary restriction on \(U\) and is used identically for \(U'\), so each individual truly private shore survives with an absolute constant probability. Jensen on each \((s,q,h)\) square shows that some colouring preserves a constant fraction of their total square mass. Once the colouring is imposed, a cross-shore repetition can occur **only in corresponding slots**, so it really cancels in the score equation. No positivity assertion is obtained by first prescribing a colour pattern on a completed octet.

## 2. Corresponding-slot repetitions cost only \(Ln^4\), inclusive of the actual names

By swapping the two horizontal roles, and reversing both chords' roles if necessary, first consider \(P=(x,y)\), \(R=(x,Y)\). If \(y=Y\), then \(P=R\), one can choose \(P,Z\), and \(W\) has the same exact nonzero score as \(Z\). Any nonzero directed binary score has \(L\) true lifts: its nonzero gap divides the score, and after fixing it the other coordinate solves a quadratic. The actual names attach at \(L\) cost, so these pairs cost \(Ln^4\).

If \(y\ne Y\), the shared root \(x\) cancels:
\[
                    g(Z)-g(W)=f(Y)-f(y).                       \tag{1}
\]
There are \(Ln^4\) suffixes \((y,Y,Z,W)\): choose \(y,Y,Z\) freely, then read the nonzero score for \(W\) in (1). Put \(k=c(Z), l=c(W)\). The unknown residue \(x\bmod h\) is a common root of the monic quadratics
\[
 C_y(X)=X^2+(y+k)X+y^2-ky+\kappa,\quad
 C_Y(X)=X^2+(Y+l)X+Y^2-lY+\kappa.                               \tag{2}
\]
After clearing their true unit denominators, a nonzero integer resultant is divisible by \(h\). It has polynomial height independently of \(h\), so gives \(L\) names, and the whole-dictionary \(h\)-uniqueness and the monic first quadratic give at most two actual \(x\) for each name. Read \(q\) only after \(x\), from the genuine nonzero \(s\). This costs \(Ln^4\), **without an exterior count of \(h\)**.

For an exact-zero resultant, if the quadratics in (2) coincide, their coefficients and \(y\ne Y\) force \(k=y+2Y\) and \(l=2y+Y\). Any fixed *exact* curvature \(k\) has \(L\) lifts by the positive binary norm
\[
             (v-u-2k)^2+3(u+v)^2=4(k^2-\kappa)
\]
with \(Z=(u,v)\). Clear the fixed polynomial-height denominator of \(k\). A zero right side gives at most a single point. Thus there are \(Ln^2\) such suffixes, and choosing \(x\) then reads the true names from \(U\), for \(Ln^3\).

Otherwise the two quadratics share exactly one root, which must be rational: a common irrational root of two monic quadratic polynomials over \(\mathbb Q\) would force equality. The first discriminant is therefore a rational square. For a shared tail rather than head we simply put the shared root first in (2), with \(k=-c(Z)\), \(l=-c(W)\) and the sign in (1) reversed. Both first discriminant conditions have the following common schematic form, with \(j=v-u\ne0\) and \(\epsilon=\pm1\):
\[
 Y_0^2=(j^2+A_0j+D)^2-4Cj^2,\quad
 A_0=3(u+\epsilon y),\quad D=3u^2+\kappa,\quad C=3y^2+\kappa.    \tag{3}
\]
Here \(Y_0\in\mathbb Z\) after clearing \(j\), since an integer that is a rational square is an integer square. The finitely many actual \(y\) with \(C=0\), or \(u\) with \(D=0\), give \(Ln^3\) suffixes directly. Outside those holes, \(A_0\ne0\): use positive roots for the plus sign and genuine within-shore privacy for the minus sign.

For fixed \(u,y,\epsilon\) in this last case, (3) has \(L\) choices of \(j\). Indeed its quartic splits into
\[
 \big(j^2+(A_0+2\sqrt C)j+D\big)
 \big(j^2+(A_0-2\sqrt C)j+D\big).
\]
The two quadratics are disjoint because \(C,D\ne0\). They cannot both have repeated roots because \(A_0\sqrt C\ne0\); if just one is repeated then \(\sqrt C\) is rational, by Galois conjugation. In that case any solution except at the single repeated root makes the other (monic nondegenerate) quadratic an integer square after clearing bounded polynomial-height denominators; factoring the difference of squares with its nonzero fixed discriminant costs \(L\).

If the quartic is squarefree, it gives a smooth genus-one curve, with rational points \(O_\pm\) at infinity and rational nontrivial 2-torsion in its Jacobian. To see this without a twist assertion, let \(B_1,B_2\) be the branch pair of the first quadratic. The divisor class \(B_1+B_2-O_+-O_-\) has order two (twice it is the divisor of that quadratic), and the complementary pair yields its negative, hence the same class. The class is nontrivial, since \(|O_++O_-|\) is the pencil generated by \(1,j\), whereas the two distinct branch points above distinct \(j\)'s are not one fibre. The unordered branch partition is Galois-stable, so the class is rational. The curve is its Jacobian with \(O_+\) as origin.

For height uniformity an explicit monic model is convenient. Put \(B=D-2C\), \(d_1=4A_0C\), \(d_0=D^2-B^2\), \(P_0=j^2+A_0j+B\), \(X=2(Y_0-P_0)\). Then
\[
 V=(2j+A_0)X-d_1,\quad U=-X,\qquad
 V^2=U^3+(A_0^2-4B)U^2+(2A_0d_1-4d_0)U+d_1^2 .
\]
The inverse away from \(U=0\) reads \(j\) rationally and then \(Y_0=P_0+X/2\); \(U=0\) has \(d_1j+d_0=0\) and \(d_1\ne0\). The monic cubic is nonsingular by the birational genus, and shifting/scaling to short integral form retains polynomial height for model and points. Apply [Naccarato, Theorem 1.1](https://arxiv.org/pdf/2105.04032) to this rational-2-torsion family to count \(L\) solutions. Thus in the common nonidentical exact-zero branch one chooses \(y,Y,u\) then reads \(v\) at \(L\) cost, then \(W\) in (1), for \(Ln^3\) suffixes, then chooses \(x\) and attaches names truthfully at \(L\) cost.

Every corresponding-slot repeat consequently costs \(\ll Ln^4\) raw completed pairs over the entire \((s,q,h)\) inventory. Multiple simultaneous repeats are included by this union bound. The proof needs positivity of raw coordinates or the stated exclusion \(u+\epsilon y=0\) (and only a constant translation of the original positive interval is relevant to the chosen fixed cubic; in an arbitrary signed interval the extra relation \(u=-\epsilon y\) itself reduces the suffix count to \(Ln^3\)). Arbitrary weights bounded by 1 can only reduce the error. There is no claim about noncorresponding repeats without the early four-role cut.

## 3. Actual quadratic-palette defect at the very same opposing h

Use the old two-mark extraction from the linked group-sum selector through the first true \(q\mid s\) stage. It supplies \(\sum_{s,q} a_{s,q}^{\,2}\gg T/L\) on actual \((P,Z)\), with a true \(h\)-pole, whole-\(A\) injective input dictionaries, and the early pure-cube q-torsion and transversal screens of that note. Its condition at this stage is \(\gamma+\xi<\delta\), where \(Q=n^\xi\) and \(T\ge n^{5+\delta}\). Assign each shore one canonical true \(h\) before looking at its future partner. Then
\[
   \sum_{s,q,h} a_{s,q,h}^{\,2} \gg T/(H L),                     \tag{4}
\]
by Cauchy over the actual band of \(O(H)\) prime names. Apply the same early four-colouring and Jensen from §1. This is a real loss of \(H\) in the *unscaled* law, not an independently supplied new bank. All future statements carry the explicit exterior factor \(H\).

Within \((s,q,h)\), co-bin the actual shore by its bottom \(c(Z)\bmod q\) and its actual normalized Fermat group sum \(T_q(P,Z)\); the cost is at most \(O(Q^2)\), and there is no second refund from q. The group-sum palette defect in §§2–3 of the linked note depends only on these labels and the real \(q\mid s\), so it applies unchanged. Its exact phase is the same regularized closing derivative \(a-c\) and its centered reference is the correct square-palette Haar value, with \(a=c(P), b=c(Z), c=c(R), d=c(W)\). Averaging primitive additive coefficients against that reference and using the group-sum character to unbin gives raw signed excess \(\gg T/(H Q^3L)\). With exterior \(H\), this is \(\gg T/(Q^3L)\).

The excess of the layer is used only to absorb removed true holes: §2 costs \(HLn^4=Ln^{5+\gamma}\); the extra exact crossing equalities \(a=c\) or \(b=d\) cost another \(HLn^4\) since each fixed exact curvature has \(L\) lifts, and then the remaining chord is read by the exact lag. A possible original recut \(t=0\) has the same cost under this fixed orientation: one true shore then determines one opposing nonzero directed score, so two binary reads with cost \(L\) suffice. The identities are on the surviving original eight coordinates; no new arbitrary edge mask is licensed. In particular \(\gamma+3\xi<\delta\) with fixed slack suffices. These holes influence a signed sum by at most their raw count times \(O(H)\), not by a signed positivity assertion.

The same \(h\) now occurs on both sides of the actual pre-resquaring shore law. This permits genuine fixed-h pinching, with no need to pretend two independently named marks are the same. It does **not** pay the exterior \(H\) of (4). A closure from this selector requires a quantitative upper on that same original weighted law, of approximately \(Ln^5/H\) in raw units, or another gain offsetting the same-\(h\) price.

[Exact regression](../experiments/check_support_same_h_curvature_repeat.js): true repeated-root pairs in positive integer rosters, cleared exact resultants, and the quartic-to-elliptic polynomial identity. The finite program does not replace the exact-zero branch proof.
