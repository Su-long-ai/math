# The third-cut additive word has no thick geometric unary carrier

This pays a supplied **geometric** phase collapse for the literal \(H_3\) of [the oriented three-recut quotient](support-oriented-three-recut-characters.md#4-exact-additive-companion-of-the-third-cut-no-operator-bound-claimed). It is not an arbitrary-set spectral bound, a promotion from a large finite-field correlation to bounded-degree carriers, or a proof of the scalar eighth. When two true bounded-degree old-row carriers make \(H_3\) unary as a rational function (even modulo Artin–Schreier), there cannot be thick native-isolated sets on both shores. The calculation identifies exactly where true raw score geometry enters, rather than treating raw and score differences as independent.

## 1. Four genuine simple-pole tests

Write the original raw row \(x,a,b,c\), with cubic score level
\[
                f(x)-f(a)-f(b)+f(c)=t,
 \qquad f(z)=z^3+\kappa z.
\]
Use the original signed raw/score-isolated native chart. Put \(U=x-a,\ V=x-b,\ d=x-a-b+c\), and \(W=U-d=b-c,\ Z=V-d=a-c\). Denote the corresponding true chord scores on the first upper directions by \(G_U=f(x)-f(a)\), \(G_V=f(x)-f(b)\). As before \(\Delta\) means first minus second original row values. After removing the known old unary score difference, the literal third-cut phase is
\[
 \widetilde H_3
  = \Delta G_V\!\left(\frac{\Delta b}{\Delta V}
                       +\frac{\Delta c}{\Delta Z}\right)
   -\Delta G_U\!\left(\frac{\Delta a}{\Delta U}
                       +\frac{\Delta c}{\Delta W}\right).          \tag{1}
\]
The identities use the **same** true exact \(t\) on the two shores, so \(\Delta G_U=\Delta(f(b)-f(c))\) and \(\Delta G_V=\Delta(f(a)-f(c))\), without requiring p to divide \(t\) for this identity.

Let \(\mathcal C,\mathcal C'\) be bounded-degree geometrically integral old-row carriers, and suppose every one of their four actual chord projections (for \(U,V,W,Z\)) is dominant to the chord plane. Otherwise one such chord image is a bounded-degree curve or finite set and its actual raw-isolated integer chords number \(O_D(n)\) by one raw-coordinate slicing; the known original exact \(t\) reads its actual complementary chord at divisor cost. That already pays a thin shore. Work in characteristic sufficiently large compared to the carrier complexity, so each nonconstant raw gap projection is generically separable. The original physical palette has no signed raw aliases between different used roots.

Suppose \(\widetilde H_3\) is an original row-plus-column rational function on \(\mathcal C\times\mathcal C'\), or equals one modulo \(B_0^p-B_0\) for a rational function \(B_0\). Look at a generic component of equality of one gap on the two shores that dominates both carriers. The gap difference vanishes simply there. The associated residue numerator is generically nonzero: on either geometric generic gap-fibre component that chord's endpoint varies by dominance, and its cubic score at a fixed nonzero gap is a genuine quadratic in that endpoint. Their two difference factors do not vanish identically in the product. Unary rational functions cannot have poles on this divisor, and a pole of \(B_0^p-B_0\) has order divisible by p and cannot cancel the simple pole of (1).

Thus at least one other one of the four gap differences must vanish identically on the same component. This forces that other gap to be algebraic over the selected gap on **both** shores: a function constant on a component of the geometric generic fibre is algebraic over the base coordinate, and equality on the product of the two components forces it to be constant on each. Partition the four nonconstant gap functions by algebraic dependence (degree-one transcendence classes); there is no singleton on either shore. If either shore has all four in one class, see §3. Otherwise each shore has two independent pairs, their unique pairmates must agree across the shores, and it remains only to analyze the following three pairings.

## 2. All three pairings contradict independence or the live raw chart

**Parallel pairing \((U,W),(V,Z)\).** The function \(d=U-W=V-Z\) is algebraic over both independent \(U,V\), hence constant on each shore. Cancellation along \(U=U'\) forces these constants to agree between the shores, so \(\Delta W=\Delta U\); similarly \(\Delta Z=\Delta V\). The two residues for U add with the same sign and force \(\Delta(a+c)=0\) along the matching divisor, since \(\Delta G_U\) varies nontrivially there. As \(a+c=x+c-U\), \(S=x+c\) is algebraic over U on each shore. Likewise the two V residues force \(S=b+c+V\) algebraic over V. Thus \(S\), and \(T=a+b=S-d\), are constant. But the true native score identity with these sums is
\[
  4\bar t=S\{S^2+3(U+V-d)^2+4\kappa\}
             -T\{T^2+3(V-U)^2+4\kappa\}.
\]
It is a nonzero polynomial relation in independent \(U,V\) unless \(S=T=0\); the latter would impose native signed aliases \(x=-c,a=-b\) on the original true roots and is absent on the live chart. Contradiction.

**Adjacent pairing \((U,V),(W,Z)\).** The function \(h=U-V=W-Z=b-a\) is algebraic over both independent pairs, hence constant on each shore, and the equality of both \(\Delta U,\Delta V\) on the pole requires the same constant on the two shores. Along it \(\Delta a=\Delta b\), while the two residues in (1) have opposite signs. Their sum is
\[
                   \Delta a\,\Delta(f(a)-f(b)).
\]
Here \(a\) varies on the generic U-fibre and \(b=a+h\). Since \(h\ne0\) by actual raw isolation, \(f(a)-f(a+h)\) is a genuine quadratic, so the residue does not vanish identically. Contradiction.

**Crossed pairing \((U,Z),(V,W)\).** The function \(s=U+Z=V+W=x-c\) is algebraic over both independent pairs, hence constant; it again agrees on the two shores. Now \(\Delta Z=-\Delta U\). Along the (U,Z) pole, \(\Delta a=\Delta c\) and the residue is
\[
                  -\Delta a\,\Delta(2f(x)-f(a)-f(b))
                 =-\Delta a\,\Delta(f(x)-f(c)).
\]
The last equality uses the same exact score level. The head \(x\) varies along the fixed U-fibre and \(c=x-s\), with \(s\ne0\) by true raw isolation. Again the genuine quadratic score difference does not give identically zero residue. Contradiction.

## 3. The one-class case is truly thin

If \(U,V,W,Z\) lie in a single transcendence class on a shore, the bounded-degree raw gap image \((U,V,d)\) is a curve. Fix one actual raw head \(x\). Its remaining gap choices come from intersecting that curve with the exact-level equation reduced at the measured prime,
\[
 f(x)-f(x-U)-f(x-V)+f(x-U-V+d)=\bar t.
\]
This polynomial viewed as a polynomial in x over the raw gap curve field has coefficient \(3d\) at \(x^2\). If \(d=0\) identically it instead has nonzero linear coefficient \(6UV\) on the live gap chart. Thus the equation holds identically on the supplied raw curve for at most two native x's. For every other real x the bounded-degree intersection gives only boundedly many native gap choices, which recover the raw positions by actual isolation. For those at most two exceptional heads choose the true upper mate arbitrary and then lift the complementary exact nonzero score at divisor cost. This gives \(O_D(Ln)\) actual rows on that shore (a zero-dimensional raw gap image is easier). In particular one cannot place two thick true bounded-degree shores inside an algebraic unary or Artin–Schreier-gauge realization of this genuine additive word.

This is complementary to the [old multiplicative geometric gauge cut](support-native-crossed-gauge.md) and the fixed-character Paley theorem for the **oriented three-recut ratio**. None of these converts the ambient formal Fourier expression into an additive spectral upper on arbitrary sparse actual old rosters. The [finite symbolic regression](../experiments/support-third-cut-additive-carrier.py) checks the native exact-level coefficients, parallel conic, and the two distinct score residues; the literal phase formula itself is also checked on the earlier fully physical old p fixture.
