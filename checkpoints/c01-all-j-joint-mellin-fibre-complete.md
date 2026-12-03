# C01 checkpoint — all-\(J\) joint Mellin/C02 fibre after repeated/antipodal endpoint payment

**Status: PROVED completion of the joint \((V,J)\to\lambda\) algebraic fibre on the live endpoint-disjoint branch. Scalar eighth remains OPEN.**

The preceding checkpoints reduced the only unresolved finite-field joint lane
to
\[
Q(V_0)=\pm Q(V_1),
\qquad
p\mid J,
\tag{1}
\]
with the double-zero pair-score sector already paid.

C02's exact identity gives, modulo the genuine first prime,
\[
(h-h')(h+h')(h^2+h'^2+4\kappa)=0.
\tag{2}
\]

This note shows that every factor in (2) still intersects the eliminated
Mellin curve in bounded degree, except for two explicit q-equal symmetry
components:

1. a repeated pair endpoint \(V_1=V_0\), already absent from the live
   endpoint-disjoint sector;
2. an antipodal endpoint \(V_1=-V_0\), whose entire all-\(\lambda\) physical
   mass is only \(n^{3+o(1)}\), exactly the raw covariance target.

Consequently, after the already-paid repeated/antipodal/double-zero pieces,
\[
\boxed{
\#\{\lambda:
(V,J,\lambda)\text{ is live}\}=O(1)
}
\]
for **every exact integer \(J\)**.

## 1. Recall the Mellin elimination curve

Use
\[
X=S(U_0),\qquad
Y=S(U_1),
\]
and
\[
s_i=S(V_i),\quad q_i=Q(V_i),\quad c_i=T(V_i).
\]

The eliminated true Mellin curve is
\[
H(X,Y)
=
q_0Y(X^3-2\kappa X+2c_0)
-q_1X(Y^3-2\kappa Y+2c_1)
=0.
\tag{3}
\]

The two original same-level defects are
\[
h=X-s_0,
\qquad
h'=s_1-Y.
\tag{4}
\]

On \(p\mid J\), C02 gives the three loci
\[
\mathcal L_-:\ h-h'=0,
\tag{5}
\]
\[
\mathcal L_+:\ h+h'=0,
\tag{6}
\]
\[
\mathcal C:\ h^2+h'^2+4\kappa=0.
\tag{7}
\]

Explicitly,
\[
\mathcal L_-:\ X+Y=s_0+s_1,
\tag{8}
\]
\[
\mathcal L_+:\ X-Y=s_0-s_1,
\tag{9}
\]
and \(\mathcal C\) is a translated conic.

If one of these curves is not a component of \(H=0\), Bézout gives only
\(O(1)\) intersection points and hence \(O(1)\) Mellin scalings.

So it remains only to classify component cases.

## 2. Equal pair potentials \(q_0=q_1\)

After dividing by the common nonzero \(q\),
\[
H_+(X,Y)
=
XY(X^2-Y^2)+2(c_0Y-c_1X).
\tag{10}
\]

The previous reducibility audit proves that the only linear components of
\(H_+\), outside coordinate lines caused by a zero pair score, are
\[
X-Y=0
\quad\text{when }c_1=c_0,
\tag{11}
\]
and
\[
X+Y=0
\quad\text{when }c_1=-c_0.
\tag{12}
\]

The residual cubic factors are irreducible, and no conic component occurs
outside the already-paid double-zero sector.

### 2.1 The \(h+h'=0\) line

For \(\mathcal L_+\) in (9) to be the component (11), we must have
\[
s_0=s_1,\qquad
c_0=c_1,\qquad
q_0=q_1.
\tag{13}
\]

But the pair coordinates
\[
(S,Q)
\]
determine the unordered physical pair. Hence
\[
(S,Q)(V_0)=(S,Q)(V_1)
\]
forces
\[
\boxed{\{V_0\}=\{V_1\}}
\tag{14}
\]
as unordered endpoint pairs.

This is a repeated physical pair endpoint. It lies in the
repeated-root/shared-endpoint sector already removed before the current
generic covariance.

Thus the entire component (11) is absent from the live endpoint-disjoint
branch.

### 2.2 The \(h-h'=0\) line

For \(\mathcal L_-\) in (8) to be the component (12), we need
\[
s_1=-s_0,\qquad
c_1=-c_0,\qquad
q_1=q_0.
\tag{15}
\]

If
\[
V_0=(a,b),
\]
then
\[
S(V_1)=-S(V_0),\qquad Q(V_1)=Q(V_0)
\]
forces the unordered pair
\[
\boxed{
V_1=\{-a,-b\}.
}
\tag{16}
\]

For the odd depressed cubic, the pair-score condition
\[
c_1=-c_0
\]
is automatic on (16).

Call this the **antipodal compressed endpoint**.

It may be endpoint-disjoint when
\[
a,b,-a,-b
\]
are four distinct roots, so it needs an actual count rather than a
repeated-root deletion.

## 3. The antipodal endpoint sector is target-scale

There are at most
\[
\boxed{O(n^2)}
\tag{17}
\]
antipodal compressed endpoints: choose the ordered pair \(V_0\in A^2\);
\(V_1\) is then determined up to the bounded orientation choice.

Fix one such \(V\). The true Gram equations have
\[
q_1=q_0=:q\ne0,
\]
\[
c_1=-c_0.
\]

Choose \(U_0\) first. Its pair score is prescribed modulo \(p\):
\[
T(U_0)=c_0.
\]
On the injective root core there are at most
\[
O(n)
\]
such pair vertices: choose one root, and the score residue determines the
other.

One chosen \(U_0\) fixes
\[
\lambda=Q(U_0)/q.
\]
Then \(U_1\) must satisfy
\[
T(U_1)=-c_0,
\qquad
Q(U_1)=Q(U_0).
\]
A01's \((T,\Phi)\) pair-code theorem gives only \(O(1)\) residue solutions.

Hence one antipodal compressed endpoint has
\[
\boxed{O(n)}
\tag{18}
\]
outer Gram configurations across **all** Mellin scalings.

Combining (17)--(18),
\[
\boxed{
\#\{\text{antipodal live Gram atoms across all }\lambda\}
\le n^{3+o(1)}.
}
\tag{19}
\]

The original row factors satisfy
\[
1/(N_gN_h)\le1,
\]
so (19) is already at the pre-\(n^{-4}\) C01 covariance target.

Thus the entire antipodal component is paid.

## 4. The conic resonance is not a component in the q-equal live sector

Outside the double-zero score sector, \(H_+\) factors at most as one line
times an irreducible cubic, or is itself irreducible.

Therefore the degree-two translated conic
\[
\mathcal C:
(X-s_0)^2+(s_1-Y)^2+4\kappa=0
\]
cannot be a component of \(H_+\).

Bézout gives
\[
\boxed{
\#(H_+\cap\mathcal C)\le8.
}
\tag{20}
\]

## 5. Opposite pair potentials \(q_0=-q_1\)

After division by \(q_0\),
\[
H_-(X,Y)
=
XY(X^2+Y^2-4\kappa)+2c_0Y+2c_1X.
\tag{21}
\]

The previous rational-root classification shows:

- outside the pure-cubic special relation, \(H_-\) is irreducible whenever
  \(c_0c_1\ne0\);
- the only non-coordinate linear factor that can occur has slope
  \[
  Y=\alpha X,\qquad \alpha^2=-1,
  \]
  in the pure cubic \(\kappa=0\);
- if exactly one pair score vanishes, only a coordinate line splits off;
- if both vanish, the whole endpoint sector is already paid by the
  double-zero checkpoint.

The defect lines (8)--(9) have slopes
\[
-1,\qquad +1.
\]
Since
\[
p\equiv3\pmod4,
\]
they are never the \(\alpha^2=-1\) line.

Thus neither \(\mathcal L_-\) nor \(\mathcal L_+\) is a component of
\(H_-\) on the live sector.

Likewise the translated conic \(\mathcal C\) can only coincide with the
degree-two factor of (21) when
\[
c_0=c_1=0,
\]
which is the already-paid double-zero pair-score sector.

Therefore
\[
\boxed{
\#\bigl(H_-\cap(\mathcal L_-\cup\mathcal L_+\cup\mathcal C)\bigr)
=O(1)
}
\tag{22}
\]
after paid pieces are removed.

## 6. All-\(J\) joint fibre theorem

Combine:

- the generic \(q_0\ne\pm q_1\) Bézout theorem;
- the \(q_0=\pm q_1,\ p\nmid J\) repair;
- the present \(p\mid J\) component classification;
- the target-scale payments of the double-zero and antipodal endpoint
  sectors;
- the repeated-endpoint deletion.

Then on the fully live generic C01 endpoint-disjoint branch,
for **every exact integer \(J\)**,
\[
\boxed{
\#\{\lambda\in\mathbf F_p^\times:
(V,J,\lambda)\text{ is live}\}
=O(1).
}
\tag{23}
\]

Including the constant \((T,Q)\) pair fibres and physical lifts,
\[
\boxed{
\#\{\text{physical outer Gram configurations at fixed }(V,J)\}
\le M^{o(1)}.
}
\tag{24}
\]

Importantly, (24) is across **all exact carries \(t=pK\)** and all true
Mellin scalings: each physical configuration determines its exact carry.

## 7. Operator consequence

C03 identifies the first non-isometric map as endpoint replication
\[
B(V)\mapsto(B(V))_{K\in\mathcal K(V)}.
\]

Equation (24) gives a new canonical relabelling of the physical completion
graph:
\[
(V,K,\lambda,\text{physical completion})
\longrightarrow
(V,J).
\]

At fixed \((V,J)\), the reverse physical degree is only \(M^{o(1)}\).
At fixed \((V,K)\), the exact pair-score anti-diagonal already gives
\(M^{o(1)}\) physical completion degree.

Thus the incidence graph between the exact-\(K\) copies and exact-\(J\)
copies has subpower degree on **both** sides.

This does not by itself make the endpoint replication norm disappear:
one endpoint can still be copied into many distinct \(J\)-coordinates.

It does prove that the all-\(K\) fan-load obstruction and the all-\(J\)
fan-load obstruction are the same up to a subpower incidence operator.
No polynomial loss is hidden in changing from exact carries to C02
potential-difference coordinates.

This is the precise bridge needed to insert the fixed-\(J\) row-normalized
Lai--Wu theorem into the exact-\(K\) endpoint-replication problem.

## 8. Successor

The remaining task is now a genuine square-function problem, not another
algebraic fibre:

> control the endpoint replication
> \[
> B(V)\mapsto(B(V))_{J\in\mathcal J(V)}
> \]
> using the row-normalized fixed-\(J\) saving, before the different
> \(J\)-copies are scalarized.

Any future argument may switch freely between \(K\) and \(J\) copies at
\(M^{o(1)}\) operator cost on the live branch.

No global STATUS.md or HANDOFF.md edit is made.
