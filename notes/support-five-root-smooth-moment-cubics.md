# The true raw cover of a five-prefix smooth moment cubic

**Unrestricted scalar eighth moment OPEN.** The [five-root exact receiver](https://github.com/Su-long-ai/math/blob/f728c2d211d8113713479a680756e9d9cdce8e18/notes/support-five-root-actual-moment-graphs.md) gives the fifth-power bound for all implicit conics and a mixed fifth-scale bound for all geometrically rational plane cubics. This note treats the remaining supplied **smooth** plane cubic as a true geometrically integral raw quadratic cover with an explicit degree ledger. It is still a positive power estimate and is not a curve supplier.

For each complete old source and first true target head \(a\), choose any real smooth irreducible affine moment cubic whose projective closure is geometrically smooth. The actual variables are
\[
\begin{gathered}
 f(z)=z^3+\kappa z,\quad C=f(a)+f(b)-f(c)-f(d)\ne0,\\
 s=a+b-c-d,\quad q=a^2+b^2-c^2-d^2,\quad
 B(s)=2[C-f(a)-f(s-a)],\quad D=s^2-2as+q.
\end{gathered}
\]
All roots live at height at most \(M\) in the unchanged original four physical roles and are private. The finitely many actual exceptional heads where \(B\) is reducible cost \(Ln^5\) as in the linked receiver. If the forecast cubic has at most nine actual rational moment points its exact-moment fibres already cost \(L\); otherwise rationalize its defining equation from those actual points and use Bezout to get the same cubic \(\Gamma/\mathbf Q\). No additional height hypothesis on the forecast is imposed.

Write \(P=[0:1:0]\) in \([s:q:w]\) coordinates at infinity. The conclusion per good five-root prefix is at most \(LM^{1/d}\) true completions, where
\[
 d=12\quad(P\notin\Gamma),\qquad
 d=9\quad(I_P(\Gamma,\{w=0\})=1),\qquad
 d=6\quad(I_P(\Gamma,\{w=0\})\in\{2,3\}).
\]
If \(D=0\) and \(B=0\) have no common point on the affine \(\Gamma\), the stronger \(L\) bound holds.

## 1. Exact physical quadratic cover, not an ambient moment-curve height bound

Write \(u=s-a,\ h=c+d\). As before \(D=2(b-c)(b-d)\ne0,\ B=3hD\). On the actual row one has
\[
 h=\frac{B}{3D},\qquad b=u+h,\qquad
 (c-d)^2=\mathcal R=(h+2u)^2-2D.                              \tag{1}
\]
All rows belong to the same raw cover; \(c,d=(h\pm\sqrt{\mathcal R})/2\). Conversely these formulas on the generic cover restore the cubic equation and original moments. Its map to \((b,c,d)\) is birational onto its image, since the original definitions of \(s,q\) and the difference \(c-d\) read back its whole function field. The true target variable height for the point estimate will therefore be the raw \(M\), not the \(M^2\) possible for \(q\).

The function \(\mathcal R\) is not a square in \(\mathbf Q(\Gamma)\). At any real infinity point other than \(P\), \(s\) has a pole and \(q=O(s)\); hence \(D/s^2\to1,\ h/s\to-2/3,\ \mathcal R/s^2\to-2/9\). A rational square cannot have this sign on a small real smooth punctured branch. A real plane cubic always has a real infinity point. If it has no real infinity point other than \(P\), the multiplicity of \(P\) is one or three (the residual degree when it is two is one and therefore real). At multiplicity one, \(s\) remains finite, \(q\) has a simple pole, \(D\sim q\), and \(\mathcal R\sim-2q\) has an odd pole. At multiplicity three, \(s\) has pole order two and \(q\) order three. Indeed, in the local chart \([x:1:w]\), smoothness and tangency make \(x=s/q\) a uniformizer and \(w\) vanish to order three. So \(q=o(s^2)\) and the same negative ratio \(-2/9\) applies.

If a rational nonsquare becomes a square over geometric constants, its quadratic extension is just a constant quadratic field (the function field of this geometrically integral curve is regular), so \(\mathcal R=e v^2\) with \(e\in\mathbf Q^\times\) nonsquare and \(v\in\mathbf Q(\Gamma)\). This case has no true affine \((c-d)^2\ne0\) lift: at any such rational point \(v\) is finite and nonzero and would give a rational square root of \(e\). Thus as soon as there is a true lift, the raw curve from (1) is geometrically integral and of degree two over \(\Gamma\). A bounded number of rational points where the chosen model is exceptional can equally be treated by the exact moment fibre. On the actual fitted locus \(D=0\) or \(c=d\) is already forbidden.

## 2. Its exact pole degrees

For the normalized raw curve, the pullback of the raw hyperplane line bundle has degree
\[
 \sum_{z} \max\{0,-v_z(b),-v_z(c),-v_z(d)\}.
\]
This is the degree of the actual raw image: the functions \((1,b,c,d)\) have no joint zero after subtracting the common minimal valuation and give the birational map above. If \(h\) has a finite pole of order \(r\) on \(\Gamma\), then \(s\) is finite and \(b\) has that pole, while \(\mathcal R\sim h^2\), so the aggregate raw pole weight is exactly \(2r\). At any other finite point the raw functions are regular.

There are at most three common zero points of \(D\) and \(B\) on the affine \(\Gamma\), the three nonrational conjugates \((s_i,2as_i-s_i^2)\) for \(B(s_i)=0\). At each one
\[
                      \min(v_z(D),v_z(B))=1.                  \tag{2}
\]
Indeed, if \(D\) has multiple vanishing, the smooth tangent of \(\Gamma\) is tangent to the parabola \(D=0\), hence \(s\) is an unramified local coordinate and \(B\) has simple vanishing. Let \(r_0\) count these common points, so \(r_0=0\) or \(3\). If \(r_0=0\), the two functions generate the unit ideal on the affine \(\Gamma\). Clearing a fixed-height effective Nullstellensatz identity (bounded-degree linear combination found by integer minors) shows \(D\) on every actual integer point divides a fixed nonzero polynomial-height integer, because \(D\mid B\). The true head readout gives \(L\) rows. Alternatively one may use the resultant of \(F_\Gamma(s,2as-s^2)\) with \(B(s)\).

At each infinity point different from \(P\) with \(w\)-contact degree \(j\), \(s\) has pole order \(j\), \(D\) order \(2j\), \(h\) order \(j\), and \(\mathcal R\) has order \(2j\). Thus the raw aggregate is \(2j\). Away from \(P\) this totals \(2(3-m)\), where \(m=I_P(\Gamma,\{w=0\})\) and \(m=0\) when \(P\notin\Gamma\).

* \(m=0\): the finite zero degree of \(D\) equals \(6\), hence finite poles of \(h\) have degree \(6-r_0\) by (2). The raw degree is \(6+2(6-r_0)\), exactly \(12\) in the remaining case \(r_0=3\).
* \(m=1\): at \(P\), \(q\) and \(D\) have poles of order one, \(h\) is finite, and the cover is ramified because \(\mathcal R\sim-2q\). Its raw pole weight there is exactly one. Finite zeros of \(D\) have degree \(5\), giving raw degree \(4+1+2(5-r_0)=9\) when \(r_0=3\).
* \(m=2\): at \(P\), \(s,q\) have pole orders \(1,2\), and let \(k=-v_P(D)\le2\) (allow real cancellation of its leading term). Then \(h\) has pole order \(3-k\). Finite zeros of \(D\) have degree \(k+2\), since the other infinity point has \(D\)-pole order two; thus \(r_0=3\) forces \(k=1\) or \(2\). The raw aggregate above \(P\) is exactly \(2(3-k)\): if \(k=1\), \(h\) dominates \(s\) and \(\sqrt{\mathcal R}\) has the same pole as \(h\); if \(k=2\) all pole orders are at most one and \(s\) has order exactly one. Add the other infinity contribution two and finite \(2(k+2-r_0)\) to get exactly six.
* \(m=3\): the pole orders at \(P\) of \(s,q,D,h\) are \(2,3,4,2\); the raw aggregate is four and finite zeros of \(D\) have degree four. The raw degree is \(4+2(4-r_0)=6\).

Apply [Paredes–Sasyk, Theorem 1.9](https://arxiv.org/pdf/2101.12174#page=3) to the absolutely integral raw affine curve, in the actual \((b,c,d)\) coordinates, to get \(LM^{1/d}\) with the corresponding \(d\). This degree-dependent bound on true raw fibres is uniform in the fitted coefficients. Allowing \(J\) forecasts and summing over the actually exposed head \(a\), then over the original opposite row weights \(\sum_Cm_C\le n^4\), costs \(LJ n^5 M^{1/d}\) when the forecasts have the stated infinity type, besides the paid heads. No new row mass is introduced. In particular the ordinary \(m=0\) case permits loss \(n^{1/6+o(1)}\) at \(M\le n^{2+o(1)}\), not arbitrary small fixed excess.


## 3. A subpower exception for an unramified physical cover

If the genuine geometrically integral cover in §1 is unramified, the bound at this five-root prefix is actually \(L\). A true rational lift supplies a rational origin on both curves. The degree-two morphism between genus-one curves is then a \(2\)-isogeny and its kernel is a rational order-two point; the dual isogeny gives rational \(2\)-torsion also on the **plane cubic** \(\Gamma\). We may use \(\Gamma\), not a Weierstrass model of the potentially unwieldy raw affine image. The \(m=1\) case cannot be unramified because of its odd pole above \(P\).

Here are explicit height checks for this use of the plane model. Move a true rational point to \([0:0:1]\), in bounded-height coordinates. Projection from it gives a double cover with a quartic model \(v^2=F_2(1,t)^2-4F_1(1,t)F_3(1,t)\), where \(F_1Z^2+F_2Z+F_3\) is the same transformed cubic. Polynomial-height affine rational coordinates of all actual nonexceptional points give polynomial-height \(t,v\); exceptional finite lines or branch points cost \(L\). Use another actual point off the finite branch/exception set (or there is already nothing to prove) and shift its parameter to \(t=0\), writing
\[
       v^2=A t^4+B_1t^3+C_1t^2+D_1t+e^2,\qquad e\in\mathbf Q^\times .
\]
Put \(\ell=D_1/(2e)\), \(x=(v+e+\ell t)/t^2\), \(y=2(x^2-A)t-(2\ell x+B_1)\). Direct elimination gives
\[
 y^2=(2\ell x+B_1)^2-4(x^2-A)(\ell^2-2ex-C_1).
\]
This is a birational Weierstrass model off boundedly many points: recover \(t\) from the linear equation for \(y\) and then \(v\). The leading cubic coefficient is \(8e\ne0\). Scaling to monic and then clearing denominators produces an integral Weierstrass model of polynomial height, and the actual rational images also have polynomial height. Rational \(2\)-torsion survives the choice of rational origin. Apply [Naccarato, Theorem 1.1](https://arxiv.org/pdf/2105.04032#page=2) with a fixed power of \(M\) exceeding its model-height cutoff. There are \(L\) true moment points, and each has \(L\) actual rows by the exact moment fibre. Summing this unramified subbranch with the original weights costs \(LJ n^5\). This is not a small-rank claim for the remaining ramified double covers.

[Exact fixture](../experiments/check_support_five_root_smooth_moment_cubics.py) exhibits the same actual four roots on a smooth rationally defined plane cubic of each of the four infinity types, all with a genuinely common cubic on the parabola. Existence is not an asymptotic lower or a positive supplier.
