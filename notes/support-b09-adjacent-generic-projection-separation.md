# Adjacent literal principal cells: all fixed-score relative functions and geometric generic separation

**Result.** For the native one-leg B09 kernel, any two distinct live sources have a nonconstant relative quotient on **every** nonzero target score cubic, not only on a generic score. This gives a geometric generic separation of adjacent fixed-word projected common-principal curves with the actual shared middle states. It does not pay the exceptional true right extensions after both of their exact scores have been frozen.

## 1. Equality of two literal functions on one score cubic detects both true source roots

Let \(f(z)=z^3+\kappa z\), \(Q(x,y)=x^2+xy+y^2+\kappa\), in characteristic zero or \(p>3\). A source \(a=(x,y)\) has \(j=x-y\ne0\), \(q=Q(x,y)\ne0\). Use the original phase (without freezing the denominator)
\[
 \varphi_a(z,w)=
 \frac{\big(jQ(z,w)-(z-w)q\big)\big(f(z)-f(x)\big)}
      {(z-x)Q(w,y)-(w-y)Q(z,x)}.
\]
For any \(S\ne0\) the target score curve \(C_S:f(z)-f(w)=S\) is geometrically integral: in gap \(g=z-w\) and total sum \(m=z+w\), its equation is
\[
 m^2=(4S/g-g^2-4\kappa)/3
\]
with a simple pole at \(g=0\). The three branches over \(z=\infty\) have \(w/z\to\rho\), \(\rho^3=1\). All three exist, by the simple local roots of the normalized cubic over the algebraic closure when \(z\) poles. In each, \(w=\rho z+O(z^{-1})\), with no constant term.

On the branch \(\rho=1\), the finite nonzero score gives \(g=O(z^{-2})\), and \(\varphi_a(z,w)\sim-\tfrac32 z^3\), independent of \(a\). On a primitive branch \(\rho\ne1\), the **literal** determinant factor is \(jS/g-gq\). Thus the full numerator has leading coefficient \(-q(1-\rho)z^4\) and **no** \(z^3\)-term. The literal denominator is
\[
 (\rho^2-\rho)z^3+\big(x+(\rho+1)y\big)z^2+O(z).
\]
It follows that if \(\varphi_{a'}/\varphi_a\) were constant on \(C_S\), the \(\rho=1\) branch first makes the constant 1. The leading coefficients on a primitive branch then make \(Q(x',y')=Q(x,y)\ne0\), and the next coefficient gives
\[
 x'+(\rho+1)y'=x+(\rho+1)y .
\]
Both primitive branches give this identity, forcing \(x'=x,y'=y\). Therefore the actual relative function is nonconstant for every two distinct actual source chords with nonzero scores, even if their heads happen to coincide or the two source scores are the same. On any clean target score curve and for every prescribed nonzero value, its fibre is uniformly bounded by degree.

An optional native Kummer consequence has a narrower but explicit hypothesis. For two distinct-source head scores, choose a simple root \(\alpha\ne x\) of \(Q(z,x)\), \(f(\alpha)=f(x)\ne f(x')\). As in the [literal exact squareclass note](support-literal-b09-exact-relative-squareclass.md), all other literal factors at \(z=\alpha\) are nonzero for all but \(O(1)\) values of \(w\). Discard \(S=f(\alpha)-f(w)\) for those finitely many \(w\)'s and for \(f'(w)=0\). Then above \(z=\alpha\) on \(C_S\), the full relative function has a simple zero, so is not a geometric \(m\)-th power for any \(m>1\). This is a statement on the actual fixed score curve before physical weighting, not arbitrary edge-mask character cancellation.

## 2. Actual two adjacent common-principal cells, no independence assumption

Use the [one-cell all-native non-dominance](https://github.com/Su-long-ai/math/blob/4b2d4a7b012c1b126b2217c822dd206d030f794a/notes/b09-all-prime-irreducible-residue-curve.md). Freeze the genuine middle reference chords \(a_1,a_2\), and freeze the left reference chords and their actual fixed score increment. Each left candidate common-principal transition projects to its middle candidate chord \(c\) in a bounded-degree finite union of curves and points. Call one live curve \(C\).

For the right incoming reference choices \(b_1,b_2\), keep the same genuine middle references and a fixed right increment \(D\). Thus each \(b_s\) varies over its own fixed-score cubic \(B_s\) of score \(d(a_s)+D\ne0\). This is a geometric parameter space for that side, not a claim of independence of physical integer choices. To have an actual right common-principal completion from \(c\), there must be \(e\) with \(d(e)=d(c)+D\ne0\) and
\[
 \varphi(a_s,b_s)\,\varphi(c,e)
   =\varphi(a_s,c)\,\varphi(b_s,e),\qquad s=1,2,
\]
with every actual phase factor live. Freeze \(c\). For every \(e\) on its fixed score curve other than \(a_1,a_2\), the two equations in \(b_s\) are two fixed levels of the nonconstant one-variable functions
\[
  \varphi(b_s,e)/\varphi(a_s,b_s)
  =-\varphi_e(b_s)/\varphi_{a_s}(b_s)
\]
on their own score cubics. By §1, each fibre is uniformly bounded. For \(e=a_s\) there may be one vacuous equation, but the other one is still nonconstant (the two actual middle reference chords are distinct). Hence the admissible \((b_1,b_2)\) at each \(c\) occupy an algebraic constructible set of dimension at most one, counted using the literal equations and genuine e-score. After \(c\) varies on the fixed left curve \(C\), the joint incidence has dimension at most two.

A two-dimensional source-parameter component dominating \(B_1\times B_2\) has generic zero-dimensional \(c\)-fibre. Components of smaller parameter image cannot enlarge the generic fibre. Equivalently, the set of \((b_1,b_2)\) for which the generic-live right projection shares \(C\) is constructible of dimension at most one, and of bounded complexity by elimination. Take the bounded number of possible left curve components and the same conclusion holds simultaneously. Thus a **geometrically generic** right extension of the genuine shared middle reference pair has only \(O(1)\) common candidate middle points, not just two separately bounded projected curves.

If an actual right reference pair is in this good class, its actual old middle points cost \(O(M^\epsilon)\) whole fixed-word chain completions by the true exact-score divisor lifts. No fresh prefix, independent score level, or artificial char projection is used. Conversely, after freezing both physical exact reference scores, the actual right reference chords may have only divisor-many lifts and all may lie on this low-dimensional exceptional parameter locus. One cannot infer a paid exceptional mass from generic geometry alone. That occurrence/aggregation problem remains, as does the original scalar theorem.

[Regression](../experiments/check_b09_fixed_score_relative_at_infinity.mjs) checks 324 literal numerator/denominator coefficients at the two formal primitive branches, over exact Eisenstein integers including nonzero κ and fixed nonzero scores. The generic incidence proof is separate.


**Two-way exceptional degree on an actually private chart.** Fix one right reference \(b_1\), still at its physical score, and work on a left component \(C\). Apart from the single possible point \(c=b_1\), the first equation now constrains \(e\) to a bounded fibre of \(\varphi_c(e)/\varphi_{b_1}(e)\) on its nonzero score cubic, by §1. Thus the \((c,e)\)-incidence has dimension at most one on the generic part of \(C\). For each such \((c,e)\), the second equation has only boundedly many \(b_2\) provided \(e\ne a_2\); this is guaranteed on the fully cross-chain endpoint-private chart. In the absence of that mask the exception \(e=a_2\) would force the candidate component to one special score, and must be kept separately rather than discarded. The \(b_2\)'s supporting a one-dimensional \(c\)-fibre are therefore only a bounded finite set. The reverse fixed-\(b_2\) argument is identical. The bad right-parameter relation has **bounded two-way degree** on this chart, not merely dimension one. This can charge a thin exact pair relation if an actual thick factor family on the native score sheets is supplied. It still cannot manufacture a large pair family after both *integer* scores have been fixed.
