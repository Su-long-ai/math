# C02 checkpoint 10 — exact B01 line labels are defect-thin off a three-value resonance

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED B01/C02 interface. Scalar eighth remains open.

The B01 exact-line label
\[
(k,m,U)
\]
is much more rigid after the ordinary defect \(h\) is retained.  On one
fixed nonzero exact level \(t\), a line label has \(M^{o(1)}\) physical
records at each prescribed \(h\), except for at most three explicit
resonant values of \(h\).

Combining this with C02's fixed-\((t,J)\) divisor relation gives a
subpower fibre for two prescribed exact-line labels and one prescribed
nonzero \(J\), away from the finite resonance menus.

This is a divisor/norm theorem.  It does not use the complete-field chirp,
so it is unaffected by A01's rank-one chirp obstruction.

## 1. Exact line coordinates

Work with the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X.
\]
Use B01/A05's native orientation
\[
e=(D,C,A,B).
\]
Put the two signed chord gaps
\[
r=C-D,\qquad j=A-B,
\]
and the ordinary defect
\[
h=j-r.
\tag{1}
\]

A B01 primitive exact-line label satisfies
\[
kj-mr=pU,
\tag{2}
\]
where \(p\) is the first prime.  Work on the generic line chart
\[
k\ne0,\qquad m\ne0,\qquad k-m\ne0.
\]
(The live A05 generic cell has slope \(\alpha=j/r\ne1\); with the usual
small primitive representative this excludes \(k=m\).)

From \(j=r+h\) and (2),
\[
\boxed{
r=\frac{pU-kh}{k-m},
\qquad
j=\frac{pU-mh}{k-m}.
}
\tag{3}
\]
Therefore once the line label and \(h\) are fixed, both physical chord
gaps are fixed exactly.  If either quantity in (3) is nonintegral, the
fibre is empty.

## 2. Exact level becomes a binary quadratic norm

Let
\[
S=A+B,\qquad T=C+D
\]
be the two chord pair-sums.  For the depressed cubic,
\[
4\bigl(P_\kappa(A)-P_\kappa(B)\bigr)
=
j(3S^2+j^2+4\kappa),
\]
and similarly for \((C,D)\).  The exact level equation
\[
P_\kappa(A)-P_\kappa(B)
-
P_\kappa(C)+P_\kappa(D)
=t
\]
is therefore
\[
\boxed{
3jS^2-3rT^2
=
K_h,
}
\tag{4}
\]
where
\[
K_h
=
4t-j(j^2+4\kappa)+r(r^2+4\kappa).
\tag{5}
\]

On the clean first-prime support,
\[
jr\ne0.
\]
If
\[
K_h\ne0,
\]
the uniform binary quadratic norm bound used in
\`notes/pair-sum-norm-bands.md\` gives
\[
\#\{(S,T):\eqref{4}\}
\le M^{o(1)}.
\tag{6}
\]
Once \(j,r,S,T\) are known, all four ordered endpoints are recovered by
\[
A=(S+j)/2,\quad B=(S-j)/2,
\]
\[
C=(T+r)/2,\quad D=(T-r)/2.
\]
Hence
\[
\boxed{
\#\{\text{physical records with fixed }(p,t,k,m,U,h)\}
\le M^{o(1)}
}
\tag{7}
\]
whenever \(K_h\ne0\).

## 3. The homogeneous norm occurs at at most three defects

The exceptional condition is
\[
K_h=0.
\]
Because \(j-r=h\),
\[
j(j^2+4\kappa)-r(r^2+4\kappa)
=
h(j^2+jr+r^2+4\kappa).
\]
Thus resonance is exactly
\[
\boxed{
h(j^2+jr+r^2+4\kappa)=4t.
}
\tag{8}
\]

Substitute (3) and clear \((k-m)^2\).  Define
\[
\begin{aligned}
\mathcal R_{p,t,k,m,U}(h)
={}&
h\Big[
(pU-mh)^2
+(pU-mh)(pU-kh)
+(pU-kh)^2\\
&\qquad\qquad
+4\kappa(k-m)^2
\Big]
-4t(k-m)^2.
\end{aligned}
\tag{9}
\]
Then
\[
K_h=0
\iff
\mathcal R_{p,t,k,m,U}(h)=0.
\tag{10}
\]

This is a genuine cubic polynomial in \(h\).  Its leading coefficient is
\[
m^2+mk+k^2>0
\tag{11}
\]
for a nonzero primitive integer direction.  Therefore
\[
\boxed{
\#\{h:K_h=0\}\le3.
}
\tag{12}
\]

The resonant equation (4) is homogeneous:
\[
jS^2=rT^2.
\]
It may split into rational lines and can carry linear physical mass, so
(12), not a false divisor bound on the homogeneous conic, is the correct
uniform statement.

This is compatible with B01/A08's sharp linear exact-line examples: one
exact line may carry \(n^{1-o(1)}\) records by using many different
nonresonant defects \(h\).

## 4. One exact line is thin at almost every defect

Let
\[
\mathcal E(p,t,k,m,U)
=
\{h:\mathcal R_{p,t,k,m,U}(h)=0\}.
\]
Then
\[
|\mathcal E|\le3
\tag{13}
\]
and for every
\[
h\notin\mathcal E
\]
the physical fibre is \(M^{o(1)}\).

Consequently, if one exact line contains \(R\) selected records outside its
three exceptional defects, it must occupy
\[
\boxed{
R\,M^{-o(1)}
}
\tag{14}
\]
different ordinary defects.

On A05's conflict-free cycles/theta, where \(h\) is already a rainbow
edge colour, each one of the three exceptional defect values can occur at
most once in the relevant globally-rainbow carrier.  Thus the homogeneous
norm branch cannot repeat many times on one such carrier for a fixed line
label.

## 5. Fixed \(t,J\) leaves only divisor-many defect pairs

For two same-level records \(q,q'\), C02 uses
\[
\Psi(q)=\frac{h^4+4\kappa h^2-4th}{3},
\qquad
J=\Psi(q)-\Psi(q').
\]
For \(J\ne0\), put
\[
\delta=h-h'.
\]
Then
\[
\delta\mid3J
\tag{15}
\]
and
\[
\frac{3J}{\delta}
=
(h+h')(h^2+h'^2+4\kappa)-4t.
\tag{16}
\]
After fixing \(t,J,\delta\) and writing \(h'=h-\delta\), (16) is a genuine
cubic in \(h\).  Hence
\[
\boxed{
(t,J)\text{ fixed},\ J\ne0
\Longrightarrow
\#\{(h,h')\}=M^{o(1)}.
}
\tag{17}
\]

## 6. Two exact-line labels + one \(J\) have a subpower nonresonant fibre

Fix
\[
p,\quad t\ne0,\quad J\ne0,
\]
and two B01 exact-line labels
\[
L=(k,m,U),\qquad
L'=(k',m',U').
\]

Restrict to pairs of physical records \(q,q'\) whose defects satisfy
\[
h(q)\notin\mathcal E(L),
\qquad
h(q')\notin\mathcal E(L').
\tag{18}
\]
By (17) there are only \(M^{o(1)}\) possible defect pairs.  By (7), each
record at its prescribed line label and defect has only \(M^{o(1)}\)
physical lifts.  Therefore
\[
\boxed{
\#\{(q,q'):
L(q)=L,\ L(q')=L',\
D(q)=D(q')=t,\
J(q,q')=J,\
\eqref{18}\}
\le M^{o(1)}.
}
\tag{19}
\]

This is an actual physical fibre theorem, not merely a residue-class
statement.

If one side lies in its three-value resonance menu, a linear fibre can
remain.  Those finite defect values must be retained as explicit
exceptional colours; they may not be silently subjected to the nonzero
norm bound.

## 7. Interaction with the dyadic broad-\(J\) residual

Checkpoint 09 shows that a supercritical \((G,H)\) block in the current
C01 small-row box must use
\[
n^{1+\eta-o(1)}GH
\]
different nonzero exact \(J\)-values.

Checkpoint 10 adds a complementary fact: once two exact B01 line labels
are prescribed, a fixed \(J\) has subpower physical multiplicity off only
three exceptional defects per line.

Therefore a surviving high-\(Q\) / many-state-pair branch cannot obtain its
large mass from repeated reuse of one finite family of exact lines at a
few \(J\)-values.  It must spread in at least one of:

1. exact \(J\);
2. B01 line labels \((k,m,U)\);
3. the explicit three-value homogeneous-resonance defects.

On an A05 carrier already rainbow in \(h\), option 3 has only constant
capacity per line, so the large branch is forced into the first two
coordinates.

## 8. Why this is safer than direct chirp insertion

A01 proves exact complete-field cofactor orthogonality, but also proves a
sharp rank-one obstruction: arbitrary physical coefficients can absorb the
cubic chirp.  Thus “many phases” alone is not a weighted estimate.

Checkpoint 10 uses only:
- the exact B01 line equation;
- the exact scalar level;
- the uniform nonzero binary norm theorem;
- C02's exact \(J\)-divisor identity.

It therefore preserves the physical root support and the original row
weights for any later insertion, and it does not assume separability of
the coefficients.

## 9. Successor

The next high-value step is a **charged line-pair count** on the legitimate
anchored C04 state-pairs:

> assign each state-pair to its deterministic B01 exact-line pair
> \((L,L')\).  Outside the at-most-three resonance defects per line, use
> (19) as the physical fibre.  Prove that the sum over line-pairs is
> square-summable after the original \(1/(N_gN_h)\) weights, or apply
> B01's phase-or-lift dichotomy to any line-pair support too large for
> direct charging.

The A08.17 and A08.20 linear matching families remain mandatory controls;
checkpoint 10 does not claim a saving for a single exact line in aggregate.
