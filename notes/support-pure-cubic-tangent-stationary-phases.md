# Pure stationary tangent completions: exact gauges and the split cubic class

**Scope.** These are exact complete finite-field identities on the tangent
of a genuine signed four-cube row, and on the global tangent of two such
rows at the same old mark. They do not replace sparse physical lifts by
complete lifts, or prove a positive-to-signed inequality.
At inert primes the pure quadratic and cubic tangent completions
supply only separable vertex signs. At split primes there are two
genuine cube classes; their product has an explicit old scalar label,
and even identical exact carries need not align them.

## Quadratic tangent

Let \(x_i\in\mathbb F_p^\times\), \(p>3\), two signs \(+1\)
and two \(-1\), and \(\sum_i\epsilon_i x_i^3=0\). Define
\[
 \ell(t)=\sum_i\epsilon_i x_i^2t_i,\quad
 q(t)=\sum_i\epsilon_i x_i t_i^2,\quad
 C(t)=\sum_i\epsilon_i t_i^3 .
\]
These are the true linear, quadratic and cubic Taylor forms
up to the fixed factors of 3. The diagonal quadratic is
nondegenerate, the vector \(x\) is isotropic and its orthogonal
hyperplane is \(\ell=0\). On this hyperplane the radical is
exactly the radial line \(\mathbb F_p x\). A hyperbolic partner
gives a nondegenerate quotient of dimension two with determinant
square class \(-\prod_i x_i\).

Thus for any \(\lambda\ne0\),
\[
    \sum_{\ell(t)=0} e_p(\lambda q(t))
             =p^2\chi_2\left(\prod_i x_i\right).
\]
Indeed the radical contributes \(p\), and the two-dimensional
Gaussian contributes \(p\chi_2(-\det q_{\rm quot})\);
the even rank makes the multiplier independent of \(\lambda\).
For a nonzero affine lift carry \(\ell(t)=c\),
adding \(\tau x\) changes \(q\) by \(2\tau c\);
the complete quadratic Gaussian is **zero**.
A further arbitrary linear perturbation either fails the kernel
condition (again zero) or merely completes the square on the
nondegenerate quotient, with the same quadratic determinant
and a scalar additive correction.

## Cubic over the same native tangent

Put \(X_i=\epsilon_i x_i^3\) and \(z_i=t_i/x_i\).
The tangent and second form become \(\sum X_i z_i=0\)
and \(\sum X_i z_i^2\); radial translation adds the same
constant to all \(z_i\). On the tangent, \(C(z+\tau)-C(z)\)
is \(3\tau\sum X_i z_i^2\), since the other lower moments
vanish. Summing over the radial variable therefore selects
the quadratic null set in the true quotient.

Assume the old signed-score chart has no proper vanishing
subsum of the four \(X_i\). For a nonradial null direction,
all four \(z_i\) are distinct: otherwise there are at most
three blocks of equal nodes, and the three zero moments
force each block's weight sum to vanish by Vandermonde.
Also \(c=\sum X_i z_i^3\ne0\), by the full four-column
Vandermonde on the distinct nodes.

If the quotient is anisotropic its null set is the origin,
so the cubic completion is \(p\). If it splits, it has
two lines with nonzero cubic coefficients \(c_+,c_-\).
It gives exactly
\[
       p\{S(\lambda c_+)+S(\lambda c_-)-1\},\qquad
       S(a)=\sum_{\tau\in\mathbb F_p} e_p(a\tau^3).
\]
Here the intersection of the two quotient lines is counted
once. At an inert prime \(p\equiv2\bmod3\) both nonzero
cubic sums are zero, so in either case the cubic completion
is just
\[
              -p\,\chi_2\!\left(\prod_i x_i\right).
\]
This is again a product of old raw slot signs, not the
literal nonlinear edge \(\phi\).

At a split prime the two \(S\)'s involve the actual
cubic residue characters of \(c_\pm\). Gauge \(z_4=0,z_1=1\)
on either nonradial null direction (all nodes are distinct),
let \(X_1=A,\ldots,X_4=D\), and set \(z_2=t\).
Then the two slopes satisfy
\[
 B(B+C)t^2+2ABt+A(A+C)=0,\qquad
 z_3=-(A+Bt)/C,
\]
with discriminant \(4ABCD\).
Lagrange interpolation gives \(D=c/(-t z_3)\);
equivalently \(c_\pm=D t_\pm(A+Bt_\pm)/C\).
Vieta evaluation gives the exact product
\[
             c_+c_-=\frac{A^2D^2(A+B)(A+C)}
                                {BC(B+C)^2}.
\]
Since \(A,B,C,D\) are cubes up to signs (also cubes),
the product cubic class is
\([(A+B)(A+C)(B+C)]\).
In the original transition order with two positive
roots \(r,w\) and negative \(x,z\), this is the class
of the true positive pair sum times the two original
first directed scores \(f(r)-f(x)\) and \(f(z)-f(r)\).
Thus even this product is a vertex-local label, not a
coupled edge phase. The individual classes need not
agree between the two actual records in an exact carry.

## Two blocks with the global tangent condition

At an old prime where both same-carry genuine rows
individually have score zero, impose the global tangent
condition \(\ell_E=\ell_F=L\) rather than freezing both
to zero. The radial shifts of the two rows retain
separate variables. With \(C_E-C_F\) in the phase
their contributions are conjugate quadratics
\[
 3\tau q_E+3L\tau^2,\qquad -3\sigma q_F-3L\sigma^2
\]
in their respective variables. For \(L\ne0\) the two
full Gaussian factors are conjugate and multiply to
\(p\). Their remaining phase is exactly the additive
difference
\[
 \left(C_E-\frac{3q_E^2}{4L}\right)
 -
 \left(C_F-\frac{3q_F^2}{4L}\right)
\]
on the two affine radial quotients; each parenthesis
is invariant under its own radial shift. For \(L=0\)
the two independent radial sums select the two
separate quadratic null sets just examined.
This computation is on the actual tangent *space*
with its common linear carry; it does not prove that
an arbitrary sparse root mask permits either complete
radial Gaussian or forces a B09 Mellin lower.

[Exact finite histogram regression](https://github.com/Su-long-ai/math/blob/7f1b9b0eceaecc8536ac96cbdc4020b70177447d/experiments/check_support_pure_tangent_cubic_stationary.js):
checks inert split and anisotropic quotients at \(p=41\),
including an affine nonzero carry that cancels identically.
At the split \(p=97\), rows \((63,82;7,20)\) and
\((78,94;4,80)\) share exact \(t_0=793072\) and all
eight actual signed raw and cube score values are private.
Their line cubic classes are \(\{1,35\}\) and \(\{1,1\}\).
All equalities of complete sums are checked by exact
histograms modulo the constant relation for a prime
additive character, not by a numerical floating threshold.
