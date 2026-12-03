# C01 checkpoint 10 — correction: the true shared-frequency Gram is an alternate-pair potential kernel

**Status: CORRECTED / PROVED true kernel. Scalar eighth remains OPEN.**

This file **withdraws the previous product-\(24^2\)/fixed-\(\delta\) argument** in its
earlier version.  That argument incorrectly treated the two chord factors of
one A01 conditional state as if they carried independent Fourier frequency
pairs.  They do not.

The correct A01 row factor is
\[
A_g(\gamma,r,s)
=
\frac1{N_g}
L_g(\gamma,r,s)L_g(\gamma,s,r),
\tag{1}
\]
so the two physical chords share the same \((r,s)\).  After a dual-hyperbola
comparison
\[
(r',s')=(\lambda r,\lambda^{-1}s),
\qquad \lambda\in\mathbf F_p^\times,
\tag{2}
\]
orthogonality imposes two equations on **sums of endpoint potentials**, not
two independent one-chord scaled-potential systems.

The corrected kernel nevertheless has a useful exact form in the same
alternate pair vertices used by C01/B09, and at one fixed true A01 scaling
\(\lambda\) it has only \(M^{o(1)}\) reverse physical fibre.

---

## 1. Original row states

Let
\[
e=((x,y),(x',y'))
\]
be a row-\(g\) conditional state and
\[
e'=((u,v),(u',v'))
\]
a row-\(h\) state:
\[
P(x)-P(y)\equiv P(x')-P(y')\equiv g\pmod p,
\tag{3}
\]
\[
P(u)-P(v)\equiv P(u')-P(v')\equiv h\pmod p.
\tag{4}
\]

Put
\[
\phi(z)=3az^2+2bz
\]
for
\[
P(z)=az^3+bz^2+cz+d.
\]

The shared-frequency row transform is
\[
L_g(\gamma,r,s)
=
\sum_{(x,y)\in\mathcal R_g}
c_{x,y}\,
e_p\!\left(-\gamma P(x)-r\phi(x)-s\phi(y)\right).
\tag{5}
\]

The second chord factor uses the same \((r,s)\), with \(r,s\) exchanged,
as in (1).

---

## 2. Exact orthogonality equations

Expand
\[
A_g(\gamma,r,s)\,
\overline{A_h(\gamma,\lambda r,\lambda^{-1}s)}
\]
and sum over \(r,s\).

The coefficient of \(r\) gives
\[
\boxed{
\phi(x)+\phi(y')
=
\lambda\bigl(\phi(u)+\phi(v')\bigr).
}
\tag{6}
\]
The coefficient of \(s\) gives
\[
\boxed{
\phi(y)+\phi(x')
=
\lambda^{-1}\bigl(\phi(v)+\phi(u')\bigr).
}
\tag{7}
\]

These are the true shared-frequency scaled-Gram equations.

They are **not** equivalent to requiring separately
\[
\phi(x)=\lambda\phi(u),\qquad
\phi(v)=\lambda\phi(y),
\]
and the analogous equations for the second chord.  Consequently the old
product of two one-chord \(24\)-fibre bounds, and its \(24^2=576\) degree
conclusion, are withdrawn.

---

## 3. Exact alternate-pair formulation

Use the C01/B09 alternate vertices
\[
U_0=(x,y'),\qquad V_0=(y,x'),
\]
\[
U_1=(u',v),\qquad V_1=(v',u).
\tag{8}
\]

Define the pair potential
\[
\Phi(a,b)=\phi(a)+\phi(b).
\tag{9}
\]

Then (6)--(7) become
\[
\boxed{
\Phi(U_0)=\lambda\Phi(V_1),
\qquad
\Phi(U_1)=\lambda\Phi(V_0).
}
\tag{10}
\]

Thus the true Fourier--Mellin Gram acts directly on the same alternate
pair vertices used in the B09 realignment, but it **crosses** the two inner
pair vertices.

The scaling \(\lambda\) here is the A01 dual-hyperbola scaling.  It is not
the B01/B09 cofactor phase \(a-a^{-1}\).

---

## 4. Pair-score residues from the row constraints

From (3),
\[
P(x)-P(y)\equiv P(x')-P(y')\pmod p,
\]
hence
\[
\boxed{
T(U_0)\equiv T(V_0)\pmod p,
}
\tag{11}
\]
where
\[
T(a,b)=P(a)+P(b).
\]

Likewise (4) gives
\[
\boxed{
T(U_1)\equiv T(V_1)\pmod p.
}
\tag{12}
\]

Therefore after fixing the compressed inner endpoint
\[
V=(V_0,V_1)
\]
and one true scaling \(\lambda\), the two outer pair vertices must satisfy
\[
\boxed{
\bigl(T(U_0),\Phi(U_0)\bigr)
=
\bigl(T(V_0),\lambda\Phi(V_1)\bigr),
}
\tag{13}
\]
\[
\boxed{
\bigl(T(U_1),\Phi(U_1)\bigr)
=
\bigl(T(V_1),\lambda\Phi(V_0)\bigr)
}
\tag{14}
\]
modulo \(p\).

---

## 5. Fixed true scaling has bounded reverse fibre

A01's genuine modular pair-code theorem gives, uniformly on good primes,
\[
\boxed{
\#\{(a,b)\in\mathbf F_p^2:
T(a,b)=C,\ \Phi(a,b)=A\}\le6.
}
\tag{15}
\]

Applying (15) independently to (13) and (14),
\[
\#U_0\le6,\qquad \#U_1\le6.
\]
Thus
\[
\boxed{
\#\{(U_0,U_1):
\text{the true Gram equations hold for fixed }(V,\lambda)\}
\le36
}
\tag{16}
\]
at residue level.

At the critical first-prime scale, the residue-to-physical lifting costs
only \(M^{o(1)}\); on the injective A01 root core that loss is already
absorbed. Hence
\[
\boxed{
\#\{\text{live outer configurations at fixed }(p,V,\lambda)\}
\le M^{o(1)}.
}
\tag{17}
\]

Exact carry, B09 phase/lift labels, A02 codes, endpoint-disjointness and
orientation restrictions can only thin this fibre.

---

## 6. Genuine row weights

On a dyadic original-row block
\[
N_g\asymp G,\qquad N_h\asymp H,
\]
each covariance atom retains
\[
\frac1{N_gN_h}\asymp\frac1{GH}.
\]

Therefore the reverse weighted degree at one fixed true A01 scaling obeys
\[
\boxed{
D^{\rm Gram}_{G,H}(V;\lambda)
\ll
\frac{M^{o(1)}}{GH}.
}
\tag{18}
\]

So a fixed dual-hyperbola scaling is never the small-row fan-load
obstruction.

---

## 7. Why this still does not close the scaling sum

The scaling
\[
\lambda
\]
is again a comparison/edge label, not a label of either physical endpoint
alone.  A large reverse fan can range over many distinct \(\lambda\)'s.

Making \(\lambda\) an orthogonal endpoint coordinate requires an incidence
copy map, exactly as in the exact-\(t\) and exact-\(K\) audits.  Its norm is
controlled by the number of true scaling values incident to an endpoint,
which is not known to be subpower.

Therefore (17)--(18) are a local fibre theorem, not a free global
square-function theorem.

---

## 8. Relation to B09 and current residual

The exact advantage of (10) is that no artificial change of physical
variables is needed: the true Gram kernel already lives on the alternate
pair vertices of C01/B09.

Consequently a valid closing route may retain the A01 scaling \(\lambda\)
inside the B09 outer/inner realignment and try to exploit Mellin
orthogonality **before** the endpoint copy is squared.

What is now known is:

1. prime-projector insertion is free;
2. fixed exact carry is locally thin but exact carry is an edge label;
3. fixed true A01 scaling is locally thin by (17);
4. broad scaling support cannot be paid by another positive fibre theorem;
5. the current small-row counterexample must also be broad in exact C02
   potential difference \(J\), by the integrated fixed-\(J\) Lai--Wu cut.

The next target is therefore a genuine \((\lambda,J)\) square-function /
rectangle estimate with rooted B03 states retained.

---

## 9. Correction record

The previous version of this file claimed that the true A01 kernel was a
subrelation of a product of two independent one-chord scaled-Gram
correspondences at fixed row difference \(\delta\), giving degree
\(24^2\).

That claim is **withdrawn**.

The correct equations are (6)--(7), equivalently (10), and the correct
proved local fibre is the fixed-\((V,\lambda)\) bound (17).

No global STATUS.md or HANDOFF.md edit is made.
