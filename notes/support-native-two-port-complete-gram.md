# The complete native two-port Gram: fixed-score geometry and the remaining relative local systems

This splits the genuine old two-port word at the **actual target score residue** in the complete native model \(p\mid t\). It identifies a possible \(p^2\) term and removes the separate danger of exceptional individual score fibres for high-order characters. It is a route to a wide-band old fixed-mode upper, not a supplier of a comparable signed positive lower or a proof of the arbitrary-set eighth estimate.

Use the original literal horizontal factors and primary field \(p\). A source row \((a,i)\) has native directed scores \(G(a)=G(i)\); a second source \((b,j)\) has \(G(b)=G(j)\). The two true vertical factors of \(V\) are removable unary factors when measuring the operator. Write, for each nonzero native score \(s\),
\[
 E_s=\{(z,w):f(z)-f(w)=s\},\qquad
 A_s=\sum_{c\in E_s(\mathbf F_p)}
             \chi\big(\phi(a,c)/\phi(b,c)\big),\quad
 B_s=\sum_{d\in E_s(\mathbf F_p)}
             \chi\big(\phi(i,d)/\phi(j,d)\big).
\]
Both character expressions are zero at omitted original factor zeros. The relative complete Gram for the true two ports is exactly \(\sum_{s\ne0}A_s B_s\), not \(\sum_s A_s\overline{B_s}\). No independence among actual row pairs is inferred from making this completion. The zero score is not in the original live native chart.

## 1. Every fixed nonzero score fibre is genuinely oscillatory at high order

The curve \(E_s\) is geometrically integral whenever \(s\ne0\): a rational root in \(w\) over \(k(z)\) of its cubic would have to be a polynomial without finite poles, then of degree one, and comparison of \(z^2,z\) and constants forces \(s=0\). It can have a finite singularity for some critical score values, but the genus and number of singularities of its normalization are uniformly bounded.

For distinct source chords \(a,b\) with nonzero raw gaps and source \(Q\)'s, \(\phi(a,c)/\phi(b,c)\) is nonconstant on **every** \(E_s\) with \(s\ne0\). At each primitive cubic-root place at infinity,
\[
  w=\lambda z+O(z^{-1}),\quad \lambda^3=1,\ \lambda\ne1,\qquad
  U_a=z^3+O(z),\quad
  N_a=-(1-\lambda)Q(a)z+O(z^{-1}),\quad
  D_a=(\lambda^2-\lambda)z^3+(x_a-\lambda^2y_a)z^2+O(z).
\]
Here \(Q(c)=s/(z-w)\) is exact, and the corrections in the cubic equality cannot introduce a constant term to \(w-\lambda z\). Consequently any constant ratio requires its \(z^{-1}\) correction to vanish at both primitive places, giving
\[
                    x_a-x_b-\lambda^2(y_a-y_b)=0
                   \quad(\lambda=\omega,\omega^2),
\]
so \(a=b\), contrary to hypothesis. The characteristic is \(>3\) and the two primitive places exist over the algebraic closure; no split assumption on \(\mathbf F_p\) is needed.

All divisor orders of such a rational function on the normalized cubic are uniformly bounded by degrees, independent of \(s,p\). For \(\chi\) whose order exceeds that bound, nonconstancy therefore excludes a geometric power at **every** \(s\ne0\) (a nonconstant function has a nonzero divisor). The curve Weil bound gives \(A_s,B_s=O(\sqrt p)\), even after taking the finite original omission of zeros/poles into account. This yields a completely uniform \(O(p^2)\) off-diagonal Gram for distinct source chords in both ports. Repeated exact/native chords are still only a bounded-divisor-multiplicity source-reference exception by the real dictionary and fixed exact \(t\).

## 2. Exact next discriminating test on the time-of-score local systems

Over an open \(V\) of the \(s\)-line consider the \(\chi\)-eigenspaces \(\mathcal F,\mathcal G\) of relative \(H^1\) of the normalized projective cyclic covers of \(E_s\) by the above two literal rational functions. These are their curve **weight-one** parts. Their ranks and number of geometric branch points are uniformly bounded by the rational-function degrees, independent of the character order. The original sums differ from the two negatives of these traces by bounded puncture terms, whose aggregate product correction is \(O(p^{3/2})\). We can shrink \(V\) by its bounded singular-score set at the negligible cost \(O(p)\) by §1.

The constructible family description uses only the fixed-degree plane branch factors: the geometric bad values arise at critical values and intersections of their horizontal branches over the \(s\)-line and at degeneration of the base cubic. They lie in a bounded-degree set independent of the cyclic order. At such a value resolve the vertical and horizontal branch support to normal crossings on the model of the cubic pencil. The downstairs fibre multiplicities are bounded by that fixed resolution. Tame base change by these multiplicities and by the cyclic order makes the local Kummer cover semistable: at a smooth horizontal/vertical crossing, the vertical exponent is removed by the cyclic tame base change and normalization is the ordinary tame horizontal Kummer cover; at vertical nodes it is the tame toroidal normalization and subdivision. Thus the weight-one local systems have bounded rank and uniformly bounded conductor (no wild Swan term in sufficiently large characteristic). Alternatively the following reduction may be used with bounded conductor as an explicit hypothesis.

The trace formula on \(V\) then gives
\[
       \sum_s A_s B_s
        =\operatorname{Tr}\!\big(\mathrm{Frob}\mid
                        H_c^2(V,\mathcal F\otimes\mathcal G)\big)
                         +O(p^{3/2}).
\]
The possible weight-four term is exactly the geometric coinvariant contribution, equivalently a common geometric constituent of \(\mathcal F\) and \(\mathcal G^\vee\) after semisimplification. Proving its absence on an actual thick private reference band would give the complete \(O(p^{3/2})\) two-port Gram on that band. This is stronger than proving each single-port curve sum small or proving one reference ratio nonconstant; those establish §1 but do not distinguish the two weight-one local systems. An argument starting from a supplied power-square row carrier does not directly prove this assertion either: traces may in principle share a constituent without literal kernel equality. The generic local-monodromy comparison (in particular at the universal levels and the real native source score levels \(G(a)=G(i)\), \(G(b)=G(j)\)) is the next test.

## 3. Exact histogram checks, with a deliberate non-private control

The [regression](../experiments/support-native-two-port-complete-gram.js) computes completed sums via exact discrete-log indices and per-score Fourier accumulation. It includes a deterministic ensemble of native signed-isolated pairs of source rows, \(p=47,\ldots,1913\), \(\kappa=0,-1,-3\), and three pairs on the actual original sixteen-root \(p=509\) level \(t=-750969947\). In this ensemble all observed private Grams have absolute magnitude below \(3p^{3/2}\); that numerical observation is not a proof. The deliberate split pure-cube control uses common nontrivial cube-root scaling on the *two* lower reference chords. This gives an actual native matching-score field configuration but deliberately violates the original signed score isolation; at a quadratic character its Gram is approximately \(0.919p^2\) on average. Indeed score-fibre substitution by the common scalar makes \(A_s=B_s\) in this control, so the real \(A_s^2\) concentration is unsurprising. One should not erase that possible spectral mechanism in an unrestricted completion argument.

A separate bounded exhaustive lower-reference search on five small fields, with fixed upper references and real modular signed/privacy restrictions, found normalized maxima consistent with \(O(p^{3/2})\) rather than a gauge-scale \(p^2\); again this is only a discriminating finite experiment. None of these complete field tests supplies an arithmetic carrier, stock-preserving old signed lower, or a sparse actual-reference operator bound for every excess.
