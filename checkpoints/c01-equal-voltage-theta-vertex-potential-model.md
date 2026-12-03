# C01 checkpoint 14 — equal-voltage common-boundary arms force an exact vertex-potential model

**Status: PROVED graph-cohomological reduction + physical edge formula. Scalar eighth remains OPEN.**

A05 already supplies a polynomial-arm common-boundary theta inside one
fixed exact
\[
(p,t,T,\eta)
\]
cell.  B04 supplies the exact edge voltage
\[
\rho_e=\frac{r_e}{h_e}
\]
and the path voltage
\[
\mathcal V(\mathcal P)
=
\sum_{e\in\mathcal P}\varepsilon_e\rho_e.
\]

Checkpoint 13 shows that at fixed C01 cross anchors and exact level, one
edge-voltage value has only subpower physical charge.

The next possible obstruction is that many root-private arms may have the
**same sum** even though their edge voltages are individually rich.

This checkpoint identifies that bad branch exactly:

> If a family of internally disjoint common-boundary arms has one common
> B04 path voltage, then on the union of those arms the physical edge
> voltage is an exact graph coboundary
> \[
> \boxed{\rho_{D\to C}=F(C)-F(D).}
> \]
> Consequently the physical shape ratio and the A01/B01 cofactor phase are
> rational functions of one vertex-potential difference.

Thus the arm-voltage problem reduces to a concrete vertex-potential
correspondence rather than an arbitrary additive-cancellation problem.

---

## 1. Equal arm voltages give a well-defined graph potential

Let
\[
\Theta=\mathcal P_1\cup\cdots\cup\mathcal P_L
\]
be a theta: all arms are oriented from the same graph vertex \(s\) to the
same graph vertex \(t\), and distinct arms have no internal graph vertex in
common.

Assume
\[
\boxed{
\mathcal V(\mathcal P_i)=V_*
\qquad
\text{for every }i.
}
\tag{1}
\]

Set
\[
F(s)=0.
\]
For a vertex \(v\) in the interior of arm \(\mathcal P_i\), define
\[
F(v)
=
\mathcal V(\mathcal P_i[s,v]),
\tag{2}
\]
the voltage of the oriented prefix from \(s\) to \(v\).

Because the arms are internally vertex-disjoint, every internal vertex
belongs to exactly one arm, so (2) is unambiguous.

At the common terminal vertex,
\[
F(t)=V_*,
\tag{3}
\]
independently of the arm by (1).

Therefore \(F\) is a well-defined rational function on all graph vertices
of \(\Theta\).

For every native-oriented edge
\[
e:D\to C
\]
inside \(\Theta\),
\[
\boxed{
F(C)-F(D)=\frac{C-D}{h_e}.
}
\tag{4}
\]
For the reverse traversal the sign changes automatically.

Thus the B04 voltage \(1\)-cochain is exact on the whole equal-voltage
theta.

Conversely, if (4) holds for some vertex potential \(F\), every
common-boundary path has the same voltage
\[
F(t)-F(s).
\]
So this is an equivalence, not only a necessary condition.

---

## 2. The physical shape ratio is a Möbius function of the potential difference

For one native physical edge
\[
e=(D,C,A,B),
\]
put
\[
r=C-D,
\qquad
j=A-B,
\qquad
h=j-r.
\]

On the generic B04 chart,
\[
rjh\ne0.
\]
Write
\[
\Delta F=F(C)-F(D)=\frac rh.
\tag{5}
\]

Then
\[
h=\frac r{\Delta F},
\]
and hence
\[
j=r+h
=
r\left(1+\frac1{\Delta F}\right).
\]

Therefore the exact shape ratio is
\[
\boxed{
\alpha:=\frac jr
=
1+\frac1{\Delta F}.
}
\tag{6}
\]

The bad values
\[
\Delta F=0,-1
\]
correspond to the excluded charts \(r=0\) or \(j=0\).

Thus an equal-voltage theta has no arbitrary edge slope:
every slope is the same fixed Möbius transform of a graph potential
difference.

---

## 3. Cofactor phase is also a vertex-difference function

A01/B01's cofactor phase is
\[
\lambda_{\rm cof}
=
\alpha-\alpha^{-1}.
\]

Substitute (6):
\[
\begin{aligned}
\lambda_{\rm cof}
&=
\frac{\Delta F+1}{\Delta F}
-
\frac{\Delta F}{\Delta F+1}\\
&=
\boxed{
\frac{2\Delta F+1}
{\Delta F(\Delta F+1)}.
}
\end{aligned}
\tag{7}
\]

Hence on an equal-voltage theta,
\[
\boxed{
\lambda_{\rm cof}(e)
=
\Lambda(F(C)-F(D)),
\qquad
\Lambda(z)=\frac{2z+1}{z(z+1)}.
}
\tag{8}
\]

The map \(\Lambda\) has uniformly bounded fibres: fixing
\(\lambda_{\rm cof}\) gives a quadratic equation in \(z\).

So the existing high-direction / phase-rich C01 branch becomes, on the
equal-arm-voltage obstruction,
a vertex-potential-difference-rich branch.

This is a genuine signed-route interface: the cofactor phase is no longer
an independent edge label.

---

## 4. Exact first lift in the same coordinates

For the canonical B03 direction
\[
(1,a)
\]
on one edge,
\[
j=a r+pU.
\tag{9}
\]
Using \(h=j-r\) and (5),
\[
(a-1)r+pU
=
\frac r{\Delta F}.
\]
Thus
\[
\boxed{
pU
=
r\left(
\frac1{\Delta F}-(a-1)
\right).
}
\tag{10}
\]

Equivalently,
\[
\boxed{
U
=
\frac{C-D}{p}
\left(
\frac1{F(C)-F(D)}-(a-1)
\right).
}
\tag{11}
\]

So on the equal-voltage branch, the exact first lift is coupled to:

- the physical graph gap \(C-D\);
- the canonical direction \(a\);
- one vertex-potential difference.

The phase-rich and first-lift-rich branches are therefore not independent
degrees of freedom on such a theta.

---

## 5. Exact cubic edge equation in the vertex-potential model

Set
\[
\delta=F(C)-F(D),
\qquad
\beta=1+\delta^{-1}.
\tag{12}
\]
Then
\[
A-B=\beta(C-D).
\]

Since every theta edge lies on the same exact nonzero level \(t\),
\[
P(A)-P(B)-P(C)+P(D)=t.
\tag{13}
\]

For fixed graph endpoints \(D,C\) and fixed potential difference
\(\delta\), write
\[
r=C-D,
\qquad
A=B+\beta r.
\]
Equation (13) becomes
\[
\boxed{
P(B+\beta r)-P(B)
=
t+P(C)-P(D).
}
\tag{14}
\]

Because
\[
\beta r\ne0,
\]
the left side is a genuine quadratic polynomial in \(B\).  Therefore
\[
\boxed{
\#\{(A,B):
D,C,\delta,t\text{ fixed}\}
\le2.
}
\tag{15}
\]

Thus after the graph potential \(F\) is specified, every graph edge has at
most two physical companion realizations.

The A05 selected graph is already simple after its one-record-per-row
selection, so (15) is mainly a structural statement: an equal-voltage
theta is an actual cubic correspondence controlled by vertex-potential
differences, not an arbitrary edge-weighted graph.

---

## 6. Relation to the broad-\(J\) residual

For every physical edge the ordinary defect is
\[
h=\frac{C-D}{F(C)-F(D)}.
\tag{16}
\]

On the fixed scalar level \(t\), C02's vertex potential is
\[
\Psi
=
\psi_t(h)
=
\frac{h^4+4\kappa h^2-4th}{3}.
\tag{17}
\]

Hence on the equal-arm-voltage branch,
\[
\boxed{
\Psi(e)
=
\psi_t\!\left(
\frac{C-D}{F(C)-F(D)}
\right).
}
\tag{18}
\]

So the already-forced broad C02 potential-difference support is now a
rational expression in:

- the physical graph gap \(C-D\);
- the vertex-potential difference \(F(C)-F(D)\).

This is the first exact formula in the current chain that sees
simultaneously

1. B04 non-coboundary path voltage;
2. A01/B01 cofactor phase;
3. B03 first lift;
4. C02 broad \(J\).

---

## 7. What is and is not closed

If the theta arms have many distinct path voltages, the all-\(\mu=1\)
B04 identity branch is killed pairwise immediately.

If instead a polynomial subfamily has one path voltage, this checkpoint
forces the exact vertex-potential model (4), with the edge formulas
(6)--(18).

This does **not** yet rule out a large physical theta of that form.
The vertex values \(F(v)\) are new rational parameters on the internal
graph vertices, and a merely positive incidence count could still support
a sparse matching-like realization.

The next theorem must use one of the already broad exact codes to control
those vertex-potential differences.

The sharp next target is:

> On an equal-voltage theta in one fixed \((p,t)\) cell, show that the
> rooted clean-turn code
> \[
> (J,\Delta\Sigma,\Delta\Tau)
> \]
> has subpower fibre after the vertex-potential differences in (18) are
> retained, or show that a polynomial-arm family forces a bounded-degree
> collision among the \(F(v)\)'s.

That target is strictly narrower than the former arbitrary arm-voltage
problem.

No global STATUS.md or HANDOFF.md edit is made.
