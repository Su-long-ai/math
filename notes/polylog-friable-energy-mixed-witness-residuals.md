# Joint residual products and three true background determinants

17 December 2026 UTC. **Unconditional upper bounds on specified
mixed residual sectors, not a proof of S01.** We use the
[rooted aligned rectangle dispersion](polylog-friable-energy-aligned-rectangles.md)
to transfer a fixed power to the joint law of the actual
background witnesses. Distinct rich rows do not have to share
any endpoint. The new result excludes small mixed residual
menus, and pays genuine affine alignment and large common
determinant factors. It does not assert that a general lifted
rectangle lands in any of these sectors.

## 1. Three outputs recover a rooted genuine lift

Fix one original comparison edge \((x,z)\), its actual native
labels and nonzero physical time. On its good rooted family
take one genuine central rectangle per distinct nonzero
cofactor displacement product, uniformly over a family of
size \(L\ge T^\chi\) for fixed \(\chi<7/192\). All four
rich colors are true integers
\(b,b+\lambda,b+\mu,b+\lambda+\mu\), with both increments
nonzero and \(\lambda=C(x'-x),\ \mu=-D(z'-z)\). Thus
\(\lambda\mu\) is a fixed nonzero scale times the dispersed
cofactor product, and has this same spread. No assertion of
independence of the two receiver directions is needed.

Choose each actual high background witness independently from
its true unmarked row of size at least
\(K_0=T^{b_*-\epsilon}\), as in the previous notes. Write
the first-end matrix in the actual color order as
\[
 W=\begin{pmatrix}w&w+B\\w+A&w+A+B+\Delta\end{pmatrix}.
\]
The second-end matrix is obtained by subtracting the four
colors, has baseline \(v=w-b\) and increments
\(A-\lambda,B-\mu\), and has the same **literal additive
defect** \(\Delta\). The initial pair \((w,v)\) is a real
witness on the fixed original edge. It can be frozen
before the central rectangle and the other three witnesses
are sampled; its row does not depend on that choice of
rectangle. This does not ask any distinct rows to share
an endpoint.

The two true products and determinants obey
\[
 \begin{split}
 U&=AB,\qquad V=(A-\lambda)(B-\mu),\\
 D_W&=\det W=w\Delta-U,\qquad
 D_V=\det V=v\Delta-V,\\
 D_W-D_V&=b\Delta-\mu A-\lambda B+\lambda\mu.                \tag{1}
 \end{split}
\]
Delete the event \(UV=0\) as a subprobability loss:
conditionally on any fixed baseline and genuine rectangle,
it requires one of the two active real witness ends to equal
the corresponding baseline end, of weight at most \(4/K_0\)
by genuine rich-row injectivity.

On the nonzero sector, the **three residual coordinates**
\((\Delta,D_W,D_V)\) and the frozen actual baseline determine
\(U,V\). Enumerate their signed ordered factor pairs.
This recovers \(A,B,A-\lambda,B-\mu\) and hence both actual
directions and the two live witnesses. The original
edge, labels and time now fix the center; the fourth live
witness is fixed by the real defect. All these integers
have polynomial height, so every fiber is \(T^{o(1)}\).
In particular the rooted product does not need to be
given as a fourth output. On this true subprobability
measure,
\[
   \max_{\mathbf r}\Pr((\Delta,D_W,D_V)=\mathbf r)
       \ll T^{o(1)} L^{-1}K_0^{-3}.                         \tag{2}
\]
The same bound holds for the squared mass and after mixing
over the baseline, since it held uniformly at each frozen
baseline. The pair \((U,V)\), without the fourth row,
has point and squared mass at most
\(T^{o(1)}L^{-1}K_0^{-2}\) by the same factor recovery.
Thus any genuine three-residual menu of size \(T^\tau\)
is powered away for \(\tau<\chi+3(b_*-\epsilon)\),
with fixed slack, despite not directly specifying the
rooted product. A menu can depend on the rooted edge or
the chosen baseline but cannot be selected after the three
live witnesses are seen. If many distinct rooted products
each allegedly have a non-negligible fraction of admitted
lifts in the same menu, use just one such center per
product in (2); this excludes that subfamily in the same
range, with the relative lift fraction charged in the
comparison. These are bounds under precisely the true
positive sampling law, not bounds on every possible
non-compressed witness tuple.

## 2. Fixed-center versions and a true modulus of the defect

For a single fixed genuine center and fixed actual baseline
\(w,v\), the three outputs in (1) fix \(AB\) and
\(\mu A+\lambda B\). Since \(\lambda\mu\ne0\), the
resulting quadratic has at most two ordered solutions,
including when \(AB=0\). Each fixes the fourth row as
well, so the point mass of the three outputs is at most
\(2/K_0^3\) on the **whole** true witness lift at a fixed
center. This uses the actual affine coefficients
\(\lambda,\mu\), not coefficients assumed independent
of the receiver roots. A prescribed nonzero bounded-degree
polynomial in three outputs is power-small here: the change
of variables from the three unfrozen witness starts to
\((\Delta,AB,\mu A+\lambda B)\) is dominant, as the
product and nonzero linear form have finite fibers and
\(\Delta\) is a separate live coordinate. Thus the polynomial
in the unfrozen starts is nonzero, and successive true
row root bounds cost \(O_{\deg}(K_0^{-1})\). A nonzero
polynomial also involving the rooted product can have only
boundedly many products where its residual section is
identically zero; charge them by \(O_{\deg}(L^{-1})\).

Here is a sharper integer-height point bound in a specific
sector, without freezing the baseline. For \(\Delta\ne0\)
the line in (1) is an actual affine integer line of
primitive step \((\lambda/g,-\mu/g)\), with
\(g=\gcd(\lambda,\mu)\). Its possible \(A,B\) lie in
an \(O(T)\) box, hence in at most
\[
             J\ll 1+Tg/\max(|\lambda|,|\mu|)
\]
successive parameter values. For each candidate the baseline
is forced by \(w=(D_W+AB)/\Delta\), and then all four
actual witness pairs are forced. Thus the point bound
improves to \(\min(2/K_0^3,J/K_0^4)\). If the genuine
nonzero defect has a squarefree factor \(m\) coprime to
\((\lambda/g)(\mu/g)\), the actual integrality of \(w\)
requires \(D_W+AB\equiv0\bmod m\). This is a genuine
quadratic in the line parameter with unit leading
coefficient; at most \(2^{\omega(m)}=T^{o(1)}\) residue
classes are possible by CRT. Thus replace \(J\) by
\(T^{o(1)}(1+J/m)\) in this sector. No abundance of such
defects is assumed.

## 3. Arithmetic affine alignment of the two residual products

Prescribe a rational line \(V=\alpha U+\beta_0\) with
polynomial-height coefficients before the live witnesses.
It may depend on the original edge and its actual baseline.
At fixed true center, for \(a=1-\alpha\ne0\) the actual
equation factors as
\[
            (aA-\lambda)(aB-\mu)
                     =\alpha\lambda\mu+a\beta_0.             \tag{3}
\]
After clearing a common denominator, a nonzero right side
has only divisor-many solutions for the two actual
independent witnesses. Its relative weight is thus
\(T^{o(1)}/K_0^2\). If the right side is zero, one actual
anchor is fixed, so at most \(2/K_0\). For
\(\alpha\ne0,1\) fixed already before choosing the center
this singularity can occur for just one **real rooted
product**, hence costs at most \(2/(LK_0)\) in the
mixed law. If the coefficients depend on the central
rectangle the nonzero-right-side bound is still valid
pointwise, but a singular product need not be rare.
For \(\alpha=0\) the test just fixes \(V\): its nonzero
case has the divisor bound, and its zero case is excluded
on the nonzero sector. If the line has small fixed common
denominator \(Q\), a real window of width \(T^\sigma\)
around it is paid by summing at most
\(O(1+Q T^\sigma)\) integer residuals. In (3) each
of these admits at most one new singular real product
for nonzero \(\alpha\ne1\); this is not a claim of
approximate factorization at zero.

On the slope-one line the equation is instead
\(\mu A+\lambda B=\lambda\mu-\beta_0\). It gives at
most \(1/K_0\) by fixing one actual witness. It also
gives
\(T^{o(1)}(1+Tg/\max(|\lambda|,|\mu|))^{1/3}/K_0^2\):
on the genuine affine integer line choose the coordinate
with the larger primitive step and count its actual
smooth first root in that true progression, then the
other witness is forced. This is a stronger estimate
on a long primitive line, not a blanket use of an
ordinary S-unit estimate.

There is a separate determinant gcd sector. Write the
four first ends as \(w,a,c,d\) in the earlier order,
and colors as \(b,b+\lambda,b+\mu,b+\lambda+\mu\).
Freeze the first three actual witnesses. Then
\[
 R=vD_W-wD_V=
 b ac-w(b+\mu)a-w(b+\lambda)c
    +w(b+\lambda)(b+\mu)+wv(b+\lambda+\mu)
\]
does not depend on the fourth. For fixed \(w\), a
wholly zero affine section in \(c\) requires
\(ba-w(b+\lambda)=0\), so at most one \(a\).
Off that section at most one \(c\) makes \(R=0\).
The exceptional weight is at most \(2/K_0\)
because \(b\ne0\). Otherwise every actual common
divisor \(q\) of the two true determinants divides
the real nonzero \(R\) and has only divisor-many
options. Their two congruences constrain the fourth
first end to at most one residue modulo
\(q/\gcd(q,w,v)\): the difference of any two solutions
is killed by both actual coefficients \(w,v\) modulo
\(q\). The earlier unmarked high-root pruning keeps
\(\gcd(w,v)=T^{o(1)}\). The **true smooth AP**
count on the fourth row therefore makes
\(q>T^{1-3b_*+\epsilon'}\) power-small for sufficiently
small richness slack relative to \(\epsilon'\).
This avoids any assertion that the determinant
coefficients are normally units.

## 4. External banks and the complete positive defect transpose

Real polynomial-height outputs also allow genuine
modular averaging. For a rooted rectangle/lift law
independent of an ordinary prime bank of size
\(T^{\omega+o(1)}\) at scale \(T^\omega\), each
distinct integer output vector gives a literal
nonzero coordinate difference with only
\(O_\omega(1)\) prime divisors in that bank.
The modular collision bound in (2) thus has only
the additive error \(T^{-\omega+o(1)}\).
For an affine or other cleared polynomial residual,
its zero weight modulo the bank is the exact
zero weight plus at most this error. More generally
a modulus-adapted positive law dominated pointwise by
\(T^\kappa\) times a reference law independent of
the bank costs that same factor on the whole bound.
One cannot infer a pointwise result after selecting
an arbitrary favorable center in each residue graph.

For comparison, there is an exact **all-menu positive
transpose** on the common real defect. In an enlarged
unmarked stock \(S\) let
\(Q(\Delta)=\#\{(a_{00},a_{10},a_{01},a_{11})\in S^4:
a_{00}-a_{10}-a_{01}+a_{11}=\Delta\}\).
Sum the genuine four-witness multiplicities of this
defect over *all* affine color triples
\((b,\lambda,\mu)\), in both orders with all integer
signs. The result is exactly \(Q(\Delta)^2\):
choose the two real endpoint quadruples independently
with that same defect; their difference grid
determines the affine color triple uniquely. Thus
the total is at most \(E(S)|S|^4\) by
\(Q(\Delta)\le Q(0)=E(S)\) and
\(\sum_\Delta Q(\Delta)=|S|^4\). This includes all
true menus but does **not** identify the physical
time \(h\) or the original root from a background
quadruple. Likewise a true two-color column with
increment \(\lambda\) gives witness displacements
\(r\) and \(r-\lambda\); two independently sampled
columns are not constrained to use the same \(r\).
Synchronizing those residuals without a measured
cost would change the positive law.

The centered determinant diversity genuinely
survives into the three-output background law
and the affine and shared-divisor sectors above.
What remains is an upper on the **generic** lifted
rectangles, with the actual time and both complete
smooth shores still present. None of the estimates
forces the whole lift into a small residual menu, a
rare affine line or a large common divisor.

[Exact finite replay](../experiments/polylog_friable_mixed_witness_residuals.mjs)
checks the signed product reconstruction, fixed-center
quadratic recovery, rational affine factorization,
nonunit determinant elimination and the full-defect transpose.
