# C01 checkpoint 12 — canonical-line polynomial ladder \(h,V,K,\Psi\)

**Status: PROVED exact C01–C02–B03 normal form. Scalar eighth remains OPEN.**

Continue from checkpoint 11. Fix one good first prime \(p\), one pair of
C01 cross anchors
\[
(y,z),
\]
and one deterministic canonical first-line label
\[
(a,U),
\qquad
a\in\{1,\ldots,p-1\}.
\]

For a physical four-root transition
\[
r=(x,y,z,w)
\]
write
\[
j=x-y,\qquad j'=z-w,
\]
\[
q=P[x,y],\qquad q'=P[z,w],
\]
and use
\[
U=\frac{j-a j'}p,
\qquad
V=\frac{q'-a q}p.
\tag{1}
\]

Let
\[
s:=j'=z-w.
\tag{2}
\]
Then every record on this fixed canonical line is parameterized by the one
integer variable \(s\), and the four quantities needed by the current
C01/C02/B03 interface have exact degrees

\[
\boxed{
\deg h=1,\qquad
\deg V=2,\qquad
\deg K=3,\qquad
\deg\Psi=4,
}
\tag{3}
\]
on the generic branch.

Here
\[
h=j-j'
\]
is C02's ordinary projected defect,
\[
K=t/p
\]
is the exact carry quotient, and
\[
\Psi
=
\frac{h^4+4\kappa h^2-4th}{3}
\]
is C02's quartic vertex potential after depressing the cubic to
\(P_\kappa(X)=X^3+\kappa X\).

This gives a direct algebraic bridge from the canonical B03 line to the
broad-\(J\) C02 variable.

---

## 1. Exact parameterization of one canonical line

Work in depressed coordinates
\[
P_\kappa(X)=X^3+\kappa X.
\]
Its divided difference is
\[
P_\kappa[r,s]
=
r^2+rs+s^2+\kappa.
\]

Since
\[
j=a s+pU,
\tag{4}
\]
we have
\[
x=y+a s+pU,
\qquad
w=z-s.
\tag{5}
\]

Therefore the projected defect is
\[
\boxed{
h(s)=j-j'=(a-1)s+pU.
}
\tag{6}
\]

If \(a\ne1\), \(s\leftrightarrow h\) is an exact affine bijection on the
physical points of the line.

---

## 2. The second B03 lift is a genuine quadratic

For the first chord,
\[
q(s)
=
j^2+3yj+3y^2+\kappa,
\qquad j=a s+pU.
\tag{7}
\]
For the second chord,
\[
q'(s)
=
s^2-3zs+3z^2+\kappa.
\tag{8}
\]

Thus
\[
V(s)
=
\frac{q'(s)-a q(s)}p
\tag{9}
\]
is explicitly
\[
\boxed{
\begin{aligned}
V(s)
={}&
\frac{1-a^3}{p}s^2\\
&+
\frac{-2a^2pU-3a^2y-3z}{p}s\\
&+
\frac{
-a p^2U^2
-3apUy
-a\kappa
-3ay^2
+\kappa
+3z^2
}{p}.
\end{aligned}
}
\tag{10}
\]

Hence, for \(a\ne1\),
\[
\boxed{\deg_s V=2.}
\tag{11}
\]
Indeed the least positive integer representative satisfies
\(a^3=1\) over the integers only when \(a=1\).

Checkpoint 11's all-carry constant fibre is the immediate consequence
\[
V(s)=V_0
\quad\Longrightarrow\quad
\#\{s\}\le2.
\]

---

## 3. The exact carry quotient is a genuine cubic

The exact two-lift identity is
\[
\boxed{
K(s)=\frac{t(s)}p=Uq(s)-sV(s).
}
\tag{12}
\]

Since \(q\) is quadratic and \(V\) has leading coefficient
\((1-a^3)/p\), the cubic coefficient of \(K\) is
\[
\boxed{
\frac{a^3-1}{p}.
}
\tag{13}
\]

More explicitly,
\[
\boxed{
K(s)
=
\frac{a^3-1}{p}s^3
+
\frac{3Ua^2p+3a^2y+3z}{p}s^2
+
O_{p,a,U,y,z,\kappa}(s).
}
\tag{14}
\]

Therefore
\[
\boxed{
a\ne1
\Longrightarrow
\deg_s K=3.
}
\tag{15}
\]

This recovers checkpoint 10's fixed-line carry cubic in the more natural
B03 parameter \(s=j'\).

In particular,
\[
K(s)=K_0
\quad\Longrightarrow\quad
\#\{s\}\le3.
\tag{16}
\]

---

## 4. C02's quartic potential is a genuine quartic on the line

C02's exact potential on one signed four-root record is
\[
\Psi
=
\psi_t(h)
=
\frac{h^4+4\kappa h^2-4th}{3}.
\tag{17}
\]
Using \(t=pK(s)\), define
\[
\Psi_{a,U;y,z}(s)
=
\frac{
h(s)^4+4\kappa h(s)^2-4pK(s)h(s)
}{3}.
\tag{18}
\]

The leading term comes only from \(h^4\) and \(-4pKh\).
By (6) and (13),
\[
h(s)
=
(a-1)s+O(1),
\]
\[
pK(s)
=
(a^3-1)s^3+O(s^2).
\]
Hence the coefficient of \(s^4\) in (18) is
\[
\frac{
(a-1)^4
-
4(a^3-1)(a-1)
}{3}.
\]
The elementary factorization is
\[
\boxed{
\frac{
(a-1)^4
-
4(a^3-1)(a-1)
}{3}
=
-(a-1)^2(a+1)^2.
}
\tag{19}
\]

Thus
\[
\boxed{
\operatorname{LC}_s\Psi
=
-(a^2-1)^2.
}
\tag{20}
\]

On the retained nonreflection generic branch,
\[
a\not\equiv\pm1\pmod p,
\]
and in particular \(a\ne1\).  With the least positive integer
representative, (20) is nonzero except at the literal integer value
\(a=1\).  Hence on the live branch
\[
\boxed{
\deg_s\Psi=4.
}
\tag{21}
\]

Consequently
\[
\boxed{
\Psi(s)=\Psi_0
\Longrightarrow
\#\{s\}\le4.
}
\tag{22}
\]

---

## 5. Degree ladder in the projected defect \(h\)

Because \(a\ne1\), equation (6) gives
\[
s=\frac{h-pU}{a-1}.
\tag{23}
\]

Therefore the same functions may be regarded as polynomials over
\(\mathbf Q\) in \(h\):
\[
V=V_{a,U;y,z}(h),\qquad \deg_hV=2,
\]
\[
K=K_{a,U;y,z}(h),\qquad \deg_hK=3,
\]
\[
\Psi=\Psi_{a,U;y,z}(h),\qquad \deg_h\Psi=4.
\tag{24}
\]

The leading coefficient of the last polynomial is
\[
\boxed{
-\left(\frac{a+1}{a-1}\right)^2.
}
\tag{25}
\]

Thus a canonical first line is literally a low-degree algebraic graph over
the C02 projected vertex \(h\).

This is the correct coarse/fine balance:

- fixing \((a,U)\) does **not** fix \(h\);
- fixing the full single label \((a,U,V)\) leaves at most two \(h\)'s;
- fixing one exact carry \(K\) leaves at most three \(h\)'s;
- fixing one C02 potential \(\Psi\) leaves at most four \(h\)'s.

No two-representative code is needed.

---

## 6. Broad-potential consequence for a long canonical line

Let \(\mathcal F\) be a family of \(R\) physical records with the same
\[
(p,y,z,a,U)
\]
on the generic branch.

By (22), one exact potential value occurs on at most four records.
Therefore
\[
\boxed{
\#\{\Psi(r):r\in\mathcal F\}
\ge R/4.
}
\tag{26}
\]

Likewise,
\[
\#\{V(r):r\in\mathcal F\}\ge R/2,
\qquad
\#\{K(r):r\in\mathcal F\}\ge R/3.
\tag{27}
\]

So a long fixed first-line family is simultaneously:

- second-lift rich;
- exact-carry rich;
- C02-potential rich.

This is stronger than merely saying that a fixed full label is
all-carry thin.

For a fixed reference record \(r_0\) on the same scalar C02 comparison,
potential differences
\[
J(r,r_0)=\Psi(r)-\Psi(r_0)
\]
inherit the same four-to-one bound:
\[
\boxed{
\#\{J(r,r_0):r\in\mathcal F\}
\ge R/4.
}
\tag{28}
\]

Equation (28) is only a one-reference statement.  It is not yet an
aggregate bound for all record pairs and does not replace C02's existing
fixed-\(J\) Lai--Wu theorem.

---

## 7. Interface with the live broad-\(J\) residual

The current integrator handoff says a surviving scalar counterexample must
already be broad in exact C02 potential difference \(J\).

Checkpoint 12 explains how that breadth is forced on one of the hardest C01
fan branches:

- checkpoint 11 says a fixed full single label has all-\(t\) charge
  \(M^{o(1)}\) at one compressed endpoint;
- if a fan nevertheless concentrates on one first line \((a,U)\), then
  (26)--(28) force linear spread in the C02 potential / one-reference
  \(J\);
- if it spreads over many first lines, checkpoint 10/11 gives phase or
  first-lift spread.

Thus every large fixed-endpoint fan is pushed into one of the signed /
square-function coordinates already identified by the global program:
\[
\boxed{
\text{phase-rich}
\quad\text{or}\quad
\text{first-lift-rich}
\quad\text{or}\quad
\text{broad C02 potential}.
}
\tag{29}
\]

No positive cardinality statement in (29) is claimed to be cancellation.

---

## 8. Exact successor

The next useful theorem should compare **two** canonical first lines.

For two fixed line data
\[
(y,z,a,U),
\qquad
(\widetilde y,\widetilde z,\widetilde a,\widetilde U),
\]
the corresponding potential polynomials are quartics in their projected
vertices.

On a fixed same-scalar-level comparison, impose
\[
J=\Psi(h)-\widetilde\Psi(h').
\tag{30}
\]

The high-value question is whether the additional exact common-carry /
B09/A02 constraints make (30) a bounded-degree correspondence except for
an explicitly classifiable identity/reflection family.  Such a theorem
would turn the current broad-\(J\) support into a genuine two-line
codegree restriction without over-refining the projected vertex.

No global STATUS.md or HANDOFF.md edit is made.
