# The literal gap discriminant is not determined by an interior curvature modulus

**Local obstruction only, not an exact or weighted counterexample.** At an early actual upper shore \(P,Z\), write \(p_0,p_1\) for its two curvatures, \(s\ne0\) for its exact score difference, and \(\kappa\) for the depressed fixed cubic. The [exact gap norm and split scalar](support-curvature-exact-split-word-and-pole-coupling.md) gives a moving quadratic discriminant \(\Delta=w^2+4p_0p_1\) on the real lower shore. For every good **fixed interior** residue modulus \(z\), the complete native raw lower fibre has \(q^2/2+O(q^{3/2})\) points of **each** nonzero quadratic sign of \(\Delta\), uniformly in the parameters below. Thus a polynomial filter on \(z\) alone such as the [four moving early splitting fields](https://github.com/Su-long-ai/math/blob/e0140478835545fb7361b48e5d1c863772610275/notes/original-moving-multiquadratic-interior-ramification.md) does not automatically force a late gap-field symbol. A selector allowed to see \(w\) itself is a different statement.

## 1. The geometric literal fibre

Work over a field of characteristic \(>3\), avoiding the explicit nonzero quantities below. Set \(d_0=p_0-p_1,\ r=d_0/z,\ \alpha=p_0-r,\ \beta=p_1+r,\ \mu=r(d_0-r)\), and suppose \(p_0p_1\alpha\beta\mu s\ne0\). The actual lower norm chart, over the free variable \(u\ne0\), is
\[
 \begin{gathered}
 v=\mu/u,\quad m=v-u,\quad w=v+u,\\
 \alpha h^2-mhk-\beta k^2=s,\\
 3S_Q^2=R_Q:=4\alpha h+4uk-h^2-4\kappa,\qquad
 3S_W^2=R_W:=4\beta k+4v h-k^2-4\kappa .
 \end{gathered}
\]
On \(h,k\ne0\) these are the true raw chords \((S_Q\pm h)/2,(S_W\pm k)/2\) with the stipulated fixed modulus and same score. The nonconstant rational formula for \(u\) is reversible on the live chart. The conic in \(h,k\) is nonsingular generically over \(u\), with homogeneous discriminant
\[
   \Delta(u)=m^2+4\alpha\beta=w^2+4p_0p_1
      =\frac{(u^2+\mu)^2+4p_0p_1u^2}{u^2}.
\]
We show that even after adjoining the two **actual midpoint** square roots of this conic, the function field is geometrically regular over the \(u\)-line. Besides the listed units, require \(s\ne0\), the cubic \(x^3+4\kappa x-4s\) to have simple roots, and \(\beta^2\ne\kappa\). If \(\kappa\ne0\), use only primes where it is a unit. Vanishing of the cubic discriminant for an exact \(s\) gives at most a fixed number of true levels and costs \(Ln^4\) original octuples by the binary-score divisor bound; otherwise its finitely many primes go into the early avoidance integer. For a fixed true early upper source, degeneracies \(\alpha\beta\mu=0,\ \beta^2=\kappa\) at finite \(z\) have degree at most two, so a degree-sixteen irreducible early filter excludes their reductions by a fixed nonzero resultant. Do not infer extra prime independence for the realized opposite shore.

## 2. Midpoint independence, including the pure specialization

Set \(\epsilon=1/u\) and use formal series over an algebraic closure of the constants. At a nonzero finite \(h\) solve the conic for \(k\) near zero. The implicit derivative of the equation multiplied by \(\epsilon\) is \(h\ne0\), and
\[
 k=\epsilon(s-\alpha h^2)/h+O(\epsilon^2),\qquad
 R_Q=-h^2-4\kappa+4s/h+O(\epsilon).
\]
At any of the three simple nonzero roots of \(h^3+4\kappa h-4s\), formal implicit lifting gives a simple zero of \(R_Q\). If \(\kappa\ne0\), \(R_W=-4\kappa+O(\epsilon)\) is nonzero at that branch. If \(\kappa=0\), the coefficient of \(\epsilon\) in \(R_W\) there is
\[
           4\bigl(\beta s/h-p_0p_1 h\bigr).
\]
It cannot vanish at all three distinct roots of \(h^3=4s\), whose squares are distinct; choose one where it is nonzero. This gives a private simple zero of \(R_Q\) in the geometric conic function field over \(u\).

Conversely at nonzero finite \(k\) solve \(h=\epsilon(s+\beta k^2)/k+O(\epsilon^2)\). Then \(R_W=-k^2+4\beta k-4\kappa+O(\epsilon)\), with a simple nonzero root (use \(4\beta\) in the pure case). At that lifted zero \(R_Q\) has a pole in the **outer** \(\epsilon\)-expansion with leading term \(4k/\epsilon\), hence is nonzero there as a function on the generic fibre. Thus \(R_W\) also has a private simple zero. The use of outer formal series only exhibits distinct simple points of the geometric conic over the function field; it is not substituting a formal root for a physical integer. Divisor parity at these two points proves independence of the two square classes over the algebraically closed \(u\)-generic base. Their biquadratic cover is geometrically integral, so the full literal function field is regular over the base field containing \(u\). All raw roots are genuinely variable, by the two independent midpoint signs, so the usual finite live gates and pairwise raw-privacy removals are proper closed sets.

The numerator of \(\Delta(u)\) has four simple nonzero zeros: its quadratic in \(u^2\) has discriminant \(16p_0p_1(\mu+p_0p_1)=16p_0p_1\alpha\beta\ne0\). Thus \(\Delta(u)\) is geometrically nonsquare already on the \(u\)-line; regularity just proved makes it remain nonsquare after the two true midpoint extensions. Consequently the quadratic cover by \(\sqrt{\Delta}\), and its nonsquare constant twist over \(\mathbb F_q\), are both geometrically integral surfaces. The [Lang–Weil estimate](https://doi.org/10.2307/2372655), with bounded ambient dimension and degrees, gives \(q^2+O(q^{3/2})\) points for each completed cover. Removing the finitely defined lower-dimensional nonlive loci costs \(O(q)\). Each nonzero \(\Delta\) point has two lifts in exactly one of the two covers. This proves the asserted two positive sign populations, with uniform error.

[Exact complete finite-field regression](../experiments/check_support_curvature_gap_sign_bifibre.js) uses the genuine nonpure \(405/77\) modality and the literal same early raw sources at \(311,479,719\), with the fixed translated early four-field filters of the original example. It verifies complete splitting in \(2,3,5,7\), an actual interior root of the filter, and both native gap signs on 807,390 distinct raw configurations across the three fields. These are full finite-field fibre counts containing the actual equations, not a claim that the arbitrary physical integer roster samples them with either sign. In particular no actual weight or positive lower may be transferred from this local result alone.
