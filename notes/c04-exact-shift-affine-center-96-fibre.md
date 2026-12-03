# C04 checkpoint 14 — exact outer shift + unsigned-square shift + affine center has absolute 96-fibre

**Status.** PROVED on the pure-cubic normalized same-level branch.  
This is a new A02/A05/C04 interface adapted to the physical \(\beta=0\) aggregation problem.

A05 previously proved that, after one source record, fixing
\[
(\Delta\Sigma,\Delta\Tau,\Theta_{\mathbf Q})
\]
leaves at most \(24\) target records.  Here the exact outer pair-score shift
\[
\tau=\Delta T(U)
\]
replaces \(\Delta\Sigma\).  The resulting fibre is still absolute:

\[
\boxed{
r_0,\ t,\ \tau,\ \Delta\Tau,\ \Theta_{\mathbf Q}
\text{ fixed}
\Longrightarrow
\#\{r_1\}\le96.
}
\]

Thus each exact \((\tau,\Delta\Tau,\Theta_{\mathbf Q})\)-color defines a two-sided bounded-degree physical operator.  The unresolved \(\beta=0\) problem is therefore entirely **cross-color coherence**, not hidden multiplicity inside one such color.

## 1. Natural coordinates and the exact outer shift

For a pure-cubic record
\[
r=(x,y,z,w)
\]
with signs \(+--+\), put
\[
\Sigma=x+y+z+w,\qquad
h=x-y-z+w,
\]
\[
\Tau=x^2+y^2+z^2+w^2,\qquad
q=x^2-y^2-z^2+w^2,
\]
\[
t=x^3-y^3-z^3+w^3,\qquad
\Omega=x^3+y^3+z^3+w^3.
\]

Let the positive outer pair be \(U=(x,w)\).  Its exact cubic pair score is
\[
T(U)=x^3+w^3.
\]
Because
\[
\Omega+t=2(x^3+w^3),
\]
two same-\(t\) records satisfy
\[
\boxed{
\tau:=T(U_1)-T(U_0)
=\frac{\Omega_1-\Omega_0}{2}.
}
\tag{1}
\]

So A02's exact Fourier shift is exactly one half of the unsigned cubic-moment increment.

A02's natural-coordinate identities give
\[
\boxed{
8t=-h^3-3h\Sigma^2+6h\Tau+6q\Sigma,
}
\tag{2}
\]
and
\[
\boxed{
8\Omega=-3h^2\Sigma+6hq-\Sigma^3+6\Sigma\Tau.
}
\tag{3}
\]

Eliminating \(q\) between (2) and (3) yields the useful symmetric formula
\[
\boxed{
8\Sigma\Omega
=
h^4-6h^2\Tau+8ht-\Sigma^4+6\Sigma^2\Tau.
}
\tag{4}
\]

## 2. Fix the source and the three live shift/center labels

Fix a source record
\[
r_0=(\Sigma_0,h_0,\Tau_0,q_0,\Omega_0)
\]
on exact level \(t\).

Fix exact values
\[
\tau,\qquad
z:=\Delta\Tau,\qquad
\Theta:=\Theta_{\mathbf Q},
\]
and work on the live affine-center chart
\[
u:=\Delta\Sigma\ne0.
\]

Then for a target record \(r_1\),
\[
\Tau_1=\Tau_0+z
\tag{5}
\]
is fixed, and by (1),
\[
\Omega_1=\Omega_0+2\tau
\tag{6}
\]
is fixed.

Write
\[
S:=\Sigma_1,\qquad H:=h_1.
\]

Equation (4) gives the first target equation
\[
\boxed{
F(S,H)=
H^4-6\Tau_1H^2+8tH
-S^4+6\Tau_1S^2-8\Omega_1S
=0.
}
\tag{7}
\]

This has total degree \(4\), with leading homogeneous form
\[
\boxed{
F_4(H,S)=H^4-S^4.
}
\tag{8}
\]

## 3. The affine-center equation gives a sextic

From (2),
\[
\boxed{
q_1(S,H)
=
\frac{
8t+H^3+3HS^2-6H\Tau_1
}{
6S
}.
}
\tag{9}
\]

A05's exact affine center is
\[
\Theta
=
\frac{\Delta\Omega}{2}
+
\frac{3\bigl((\Delta q)^2-(\Delta\Tau)^2\bigr)}
{8\Delta\Sigma}.
\]
Using (1), this is
\[
\boxed{
\Theta-\tau
=
\frac{3\bigl((q_1-q_0)^2-z^2\bigr)}
{8(S-\Sigma_0)}.
}
\tag{10}
\]

Set
\[
K:=\Theta-\tau
\]
and
\[
N(S,H)
=
8t+H^3+3HS^2-6H\Tau_1-6Sq_0.
\tag{11}
\]
Since
\[
q_1-q_0=\frac{N(S,H)}{6S},
\]
clearing denominators in (10) gives
\[
\boxed{
G(S,H)
=
N(S,H)^2
-36S^2z^2
-96S^2(S-\Sigma_0)K
=0.
}
\tag{12}
\]

The polynomial \(G\) has total degree \(6\).  Its leading homogeneous form is
\[
\boxed{
G_6(H,S)
=
\bigl(H^3+3HS^2\bigr)^2
=
H^2(H^2+3S^2)^2.
}
\tag{13}
\]

## 4. The quartic and sextic have no common component

Over \(\mathbf C[H,S]\),
\[
F_4=(H-S)(H+S)(H^2+S^2),
\]
while
\[
G_6=H^2(H^2+3S^2)^2.
\]

These two leading homogeneous forms are coprime:
\[
\boxed{
\gcd(F_4,G_6)=1.
}
\tag{14}
\]

If \(F\) and \(G\) had a nonconstant common factor, the leading homogeneous form of that factor would divide both \(F_4\) and \(G_6\), contradicting (14).  Therefore
\[
\boxed{
\gcd(F,G)=1.
}
\tag{15}
\]

So the projective closures of \(F=0\) and \(G=0\) have no common curve component.

By Bézout,
\[
\boxed{
\#\{(S,H)\in\mathbf C^2:F(S,H)=G(S,H)=0\}
\le 4\cdot6=24,
}
\tag{16}
\]
counting multiplicity.  Restricting to physical positive integer solutions only decreases the count.

No discriminant exception, genericity hypothesis, or divisor estimate is needed for (16).

## 5. Lift back to physical records

For each surviving pair \((S,H)\),

- \(\Tau_1\) is already fixed by (5);
- \(q_1\) is fixed by (9).

A02's natural-coordinate theorem says
\[
(\Sigma_1,h_1,\Tau_1,q_1)
\]
determines the ordered physical four-root record with multiplicity at most \(4\).

Therefore
\[
\boxed{
\#\{r_1:
t(r_1)=t,\
\Delta T(U)=\tau,\
\Delta\Tau=z,\
\Theta_{\mathbf Q}=\Theta
\}
\le96.
}
\tag{17}
\]

The bound is uniform in the source record and in the exact integer/rational values of the three labels.

## 6. Reverse degree is also at most 96

Swap \(r_0,r_1\).  Then
\[
\tau\mapsto-\tau,\qquad
z\mapsto-z,\qquad
\Delta\Sigma\mapsto-\Delta\Sigma,
\qquad
\Delta q\mapsto-\Delta q.
\]

From the definition of the center,
\[
\boxed{
\Theta_{\mathbf Q}(r_1,r_0)
=
-\Theta_{\mathbf Q}(r_0,r_1).
}
\tag{18}
\]

Thus a fixed forward color
\[
(\tau,z,\Theta)
\]
becomes the fixed reverse color
\[
(-\tau,-z,-\Theta),
\]
and the same argument gives reverse degree at most \(96\).

Hence the incidence matrix \(A_{\tau,z,\Theta}\) of actual same-level physical pairs has
\[
\|A_{\tau,z,\Theta}\|_1\le96,
\qquad
\|A_{\tau,z,\Theta}\|_\infty\le96.
\]

Schur therefore gives
\[
\boxed{
\|A_{\tau,z,\Theta}\|_{\ell^2\to\ell^2}
\le96.
}
\tag{19}
\]

The same bound holds after arbitrary deletions and after multiplying retained edges by unit-modulus physical phases.

## 7. Consequence for the \(\beta=0\) frontier

A02's hybrid exact-shift theorem already proves the correct
\[
n^{-2+o(1)}
\]
squared energy when exact \(\tau\) is retained, but its Fourier \(L^2(d\beta)\) estimate alone does not control the physical point \(\beta=0\).

Checkpoint 14 sharpens the meaning of that obstruction.

Once the exact natural shift \(z=\Delta\Tau\) and affine center \(\Theta\) are retained, **one exact \(\tau\)-color is already an absolute bounded operator**.  Therefore a fixed-power \(\beta=0\) excess cannot be caused by hidden continuation multiplicity inside one
\[
(\tau,z,\Theta)
\]
bucket.

Any such excess must be caused by coherent interaction between **different** colors
\[
(\tau,z,\Theta)\ne(\tau',z',\Theta').
\]

Squaring that coherent sum necessarily creates physical two-edge wedges / rectangles with different shift-center colors.  This is exactly the regime where:

- C04 checkpoint 12 supplies row-normalized Cartesian wedge amplification;
- C04 checkpoint 01 isolates genuine high-\(Q\) rectangle mass;
- C01 checkpoint 16 supplies the signed Jacobi \(C_4\) holonomy on the equal-voltage branch.

Thus the \(\beta=0\) problem has been reduced one step further:
\[
\boxed{
\text{from within-color multiplicity to cross-color rectangle coherence.}
}
\]

## 8. Scope and successor

This does **not** sum the many \((\tau,z,\Theta)\) colors by triangle inequality.

It proves that every individual color is harmless and identifies the only possible source of the missing power as cross-color coherence.

**NEXT.** In the fourth trace of the physical \(\beta=0\) operator, retain the two incident
\[
(\tau,z,\Theta)
\]
colors on each common-source wedge.  Use checkpoint 12 to force a large cross-color wedge family and then test whether:

1. equal-center collisions can be charged by the 96-fibre theorem plus row-normalized feature collision; or
2. different-center rectangles carry C01's nondegenerate Jacobi holonomy.

Do not return to an \(L^2(d\beta)\Rightarrow\beta=0\) point-evaluation argument.
