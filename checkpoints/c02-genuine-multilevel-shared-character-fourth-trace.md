# C02 checkpoint 45 — genuine multilevel shared-character / weighted-voltage fourth trace is target-scale

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED physical weighted fourth trace for the genuine level-weighted B04 voltage. Scalar eighth remains open pending placement in the global zero-voltage / multiplier split.

Checkpoint 44 corrected the voltage coordinate:
\[
\mathcal W(c,d)
=
\bigl(G(c)-G(d)\bigr)\frac{q}{j-q}.
\]

This checkpoint proves that the physical single-character holonomy and this
**genuine multilevel** voltage have uniformly bounded joint target fibres,
apart from an explicit at-most-two voltage menu which is already target-scale
by the atom cap.

Consequently the shared-character fourth-trace theorem survives with the
real B04 level weights:
\[
\boxed{
\frac1{p(p-1)}
\sum_{\chi,\xi}
\|A_{\chi,\xi}^{\rm multi}\|_{S_4}^4
\ll
\beta\mu^2+n^2\beta^2\mu^2.
}
\tag{1}
\]

At
\[
\beta=n^{-2+o(1)},\qquad \mu\le1,
\]
\[
\boxed{
\frac1{p(p-1)}
\sum_{\chi,\xi}
\|A_{\chi,\xi}^{\rm multi}\|_{S_4}^4
\ll
n^{-2+o(1)}\mu^2.
}
\tag{2}
\]

No auxiliary unweighted voltage average is used.

## 1. Setup

Let
\[
c_i=(x_i,y_i),
\qquad
j_i=x_i-y_i,
\qquad
g_i=P(x_i)-P(y_i),
\qquad i=1,2.
\]
Let
\[
d=(z,w),
\qquad
q=z-w,
\qquad
g_d=P(z)-P(w).
\]

For the native B04 edge from source chord \(c_i\) to target chord \(d\),
the exact level is
\[
t_i(d)=g_i-g_d.
\]
The genuine multilevel voltage coordinate is
\[
\mathcal W_i(d)
=
(g_i-g_d)\frac{q}{j_i-q}.
\]

Put
\[
\boxed{
\mathcal W_{12}(d)
=
\mathcal W_1(d)-\mathcal W_2(d).
}
\tag{3}
\]

Checkpoint 44 gives
\[
\boxed{
\mathcal W_{12}(d)
=
\frac{
q\left[
A+qB+\Delta g_d
\right]
}{
(j_1-q)(j_2-q)
},
}
\tag{4}
\]
where
\[
\Delta=j_1-j_2,
\]
\[
A=g_1j_2-g_2j_1,
\]
\[
B=g_2-g_1.
\]

The physical shared-character holonomy is the rational function
\[
\mathcal F_{c_1,c_2}(d)
=
\frac{\lambda(c_2,d)/\lambda(c_1,d)}
     {\mu(c_2,d)/\mu(c_1,d)}
\]
from the integrator's single-character B09 theorem.

Fix one first target \(d_1\) and set
\[
C=\mathcal F_{c_1,c_2}(d_1),
\qquad
W_0=\mathcal W_{12}(d_1).
\]
The second target \(d_2\) in the joint fourth trace must satisfy
\[
H_C(z,w)=0,
\tag{5}
\]
\[
V_{W_0}(z,w)=0.
\tag{6}
\]

Here
\[
\deg H_C\le8
\]
and checkpoint 44 gives
\[
\deg V_{W_0}\le4.
\]

## 2. Midpoint-gap form of the weighted-voltage curve

Assume first
\[
\Delta=j_1-j_2\ne0.
\tag{7}
\]

Use
\[
q=z-w,
\qquad
m=\frac{z+w}{2}.
\]
For
\[
P_\kappa(X)=X^3+\kappa X,
\]
\[
g_d
=
q\left(3m^2+\frac{q^2}{4}+\kappa\right).
\tag{8}
\]

Clearing the denominator in (4), the voltage level becomes
\[
\boxed{
3\Delta q^2m^2+R_{W_0}(q)=0,
}
\tag{9}
\]
where
\[
\boxed{
\begin{aligned}
R_W(q)
={}&
\frac{\Delta}{4}q^4\\
&+(\Delta\kappa+B-W)q^2\\
&+\bigl(A+W(j_1+j_2)\bigr)q\\
&-Wj_1j_2.
\end{aligned}
}
\tag{10}
\]

The live chart removes
\[
q=0,j_1,j_2.
\]

## 3. Reducible voltage levels form a menu of size at most two

Over the algebraic closure, (9) can be reducible only if
\[
R_W(q)
\]
is a constant times a square polynomial in \(q\), because the coefficient
of \(m^2\) is a nonzero constant times \(q^2\), itself a square in the
rational function field.

Since \(R_W\) has no \(q^3\)-term, a square quartic must have no \(q\)-term.
Thus reducibility requires
\[
\boxed{
A+W(j_1+j_2)=0
}
\tag{11}
\]
and
\[
\boxed{
(\Delta\kappa+B-W)^2
=
-\Delta Wj_1j_2.
}
\tag{12}
\]

If
\[
j_1+j_2\ne0,
\]
equation (11) fixes at most one \(W\).

If
\[
j_1+j_2=0
\]
and \(A\ne0\), there is no reducible value.

If
\[
j_1+j_2=0
\]
and \(A=0\), equation (12) is quadratic in \(W\), so there are at most two.

Therefore:
\[
\boxed{
\#\mathcal E_W(c_1,c_2)\le2,
}
\tag{13}
\]
where \(\mathcal E_W\) is the set of voltage levels for which
\(V_W\) is reducible.

## 4. Every exceptional weighted-voltage level is target-scale by itself

For \(\Delta\ne0\), the degree-four homogeneous part of \(V_W\) is
\[
\boxed{
V_W^{(4)}
=
\Delta(z-w)^2(z^2+zw+w^2),
}
\tag{14}
\]
so \(V_W\) is never the zero polynomial.

Hence a fixed exceptional level \(W\) cuts the Cartesian target set
\(A\times A\) in at most
\[
4n
\]
points by the standard bounded-degree Cartesian polynomial bound.

With physical atom cap
\[
b_d\le\beta,
\]
the total target mass on one exceptional voltage is
\[
\boxed{
\ll n\beta.
}
\tag{15}
\]

Since there are at most two values, all target pairs with
\[
W_0\in\mathcal E_W
\]
have weighted mass
\[
\boxed{
\ll n^2\beta^2.
}
\tag{16}
\]

No holonomy estimate is needed for this exceptional menu.

## 5. An irreducible voltage curve cannot be a holonomy component when C != 1

Now take
\[
W_0\notin\mathcal E_W.
\]
Then \(V_{W_0}\) is irreducible.

The physical holonomy polynomial from the paired-B09 theorem is
\[
H_C
=
(Q_d-r_2q)N_1D_2
-
C(Q_d-r_1q)N_2D_1,
\tag{17}
\]
with the same notation as the main holonomy checkpoint.

Its total-degree-eight homogeneous part is
\[
\boxed{
H_C^{(8)}
=
(C-1)\,
wz^4\,
(z-w)\,
(z^2+zw+w^2).
}
\tag{18}
\]

Suppose
\[
C\ne1.
\]
If the irreducible degree-four curve \(V_{W_0}\) were a component of
\(H_C\), its leading homogeneous form (14) would divide (18).

But (14) contains
\[
(z-w)^2,
\]
whereas (18) contains only one factor
\[
z-w.
\]
The other factors \(w,z,z^2+zw+w^2\) are coprime to \(z-w\) in
characteristic \(p>3\).

Contradiction.

Thus:
\[
\boxed{
C\ne1
\Longrightarrow
\gcd(V_{W_0},H_C)=1.
}
\tag{19}
\]

## 6. The level C=1 is also impossible

At
\[
C=1,
\]
the degree-eight part (18) vanishes and the holonomy polynomial has degree at
most seven.

Insert the physical source parameters
\[
r_i=\frac{P[x_i,y_i]}{j_i}.
\]
A direct homogeneous expansion gives
\[
\boxed{
H_1^{(7)}(z,z)
=
-6(j_1-j_2)z^7.
}
\tag{20}
\]

Since
\[
j_1\ne j_2
\]
and the active prime is \(>3\),
\[
H_1^{(7)}
\]
is not divisible even by one factor \(z-w\).

But if the degree-four irreducible \(V_{W_0}\) divided \(H_1\), its leading
form (14) would divide the leading form of \(H_1\), in particular forcing
\[
(z-w)^2\mid H_1^{(7)}.
\]
This contradicts (20).

Therefore
\[
\boxed{
C=1
\Longrightarrow
\gcd(V_{W_0},H_1)=1.
}
\tag{21}
\]

Combining (19),(21), every nonexceptional weighted-voltage level is
coprime to every physical single-character holonomy level.

## 7. Constant joint target fibre for distinct source gaps

By Bézout,
\[
\boxed{
\#\{d_2:
\mathcal F(d_2)=\mathcal F(d_1),\
\mathcal W_{12}(d_2)=\mathcal W_{12}(d_1)
\}
\le
8\cdot4=32
}
\tag{22}
\]
whenever
\[
j_1\ne j_2
\]
and
\[
W_0\notin\mathcal E_W.
\]

For arbitrary target weights with cap \(\beta\) and mass \(\mu\), Sections
4 and 7 give, for every distinct-gap source pair,
\[
\boxed{
\sum_{\substack{d_1,d_2\\
H_\theta=1,\ H_{\mathcal W}=0}}
b_{d_1}b_{d_2}
\ll
\beta\mu+n^2\beta^2.
}
\tag{23}
\]

## 8. Equal source gaps

Let
\[
j_1=j_2=j.
\]

Then checkpoint 44 gives
\[
\mathcal W_{12}(d)
=
(g_1-g_2)\frac{q}{j-q}.
\tag{24}
\]

### Different source scores

If
\[
g_1\ne g_2,
\]
voltage equality is equivalent to
\[
q_1=q_2.
\]
The total weighted target-pair mass with equal gap is
\[
\sum_q B_q^2
\le
n\beta\mu.
\tag{25}
\]

The source equal-gap pair mass satisfies the identical bound
\[
\sum_j B_j^2
\le
n\beta\mu.
\tag{26}
\]

Thus this branch costs
\[
\boxed{
\ll n^2\beta^2\mu^2.
}
\tag{27}
\]

### Equal source gap and equal source score

Fixing \((j,g)\) gives at most two oriented physical cubic chords, because
\[
P(y+j)-P(y)=g
\]
is quadratic in \(y\).

Therefore the weighted source-pair mass in this double-equality branch is
\[
\ll\beta\mu.
\tag{28}
\]

For distinct source chords, the single-character holonomy theorem leaves at
most
\[
O(n)
\]
second targets for every first target, so the target-pair mass is
\[
\ll n\beta\mu.
\tag{29}
\]

Their product is
\[
\boxed{
\ll n\beta^2\mu^2,
}
\tag{30}
\]
smaller than (27).

The source diagonal \(c_1=c_2\) costs
\[
\boxed{\le\beta\mu^3.}
\tag{31}
\]

## 9. Genuine multilevel weighted fourth trace

Let
\[
|\kappa(c,d)|\le1
\]
collect all support labels and unit phases retained before the trace.

Define
\[
\boxed{
A_{\chi,\xi}^{\rm multi}(c,d)
=
1_E(c,d)\sqrt{b_cb_d}\,
\kappa(c,d)\,
\chi(\theta(c,d))\,
e_p\bigl(\xi\mathcal W(c,d)\bigr).
}
\tag{32}
\]

Average over the one physical shared character and the genuine multilevel
voltage frequency:
\[
\mathfrak T_{\rm multi}
=
\frac1{p(p-1)}
\sum_{\chi,\xi}
\|A_{\chi,\xi}^{\rm multi}\|_{S_4}^4.
\tag{33}
\]

Orthogonality makes (33) exactly the weighted rectangle count satisfying
\[
H_\theta=1,
\qquad
H_{\mathcal W}=0.
\]

Using (23), summing source mass, and adding (27),(30),(31),
\[
\boxed{
\mathfrak T_{\rm multi}
\ll
\beta\mu^3
+n^2\beta^2\mu^2.
}
\tag{34}
\]

Since
\[
\mu\le1,
\]
\[
\boxed{
\mathfrak T_{\rm multi}
\ll
\beta\mu^2
+n^2\beta^2\mu^2.
}
\tag{35}
\]

At the physical atom cap
\[
\beta=n^{-2+o(1)},
\]
both terms are target-scale:
\[
\boxed{
\mathfrak T_{\rm multi}
\ll
n^{-2+o(1)}\mu^2.
}
\tag{36}
\]

This is the genuine level-weighted replacement for the abstract unweighted
voltage trace.

## 10. Exact scope

Equation (36) is a valid physical weighted trace theorem for any branch in
which the proof genuinely inserts the Fourier projector for the additive
multilevel B04 voltage.

It does **not** say that every B09 endpoint atom is subject to a voltage
constraint.

Its direct use is the all-unity / zero-return-voltage part of the B04
cycle/ladder split:

- nonzero multilevel voltage already makes the all-unity return germ
  nonidentity;
- zero multilevel voltage is represented by the exact Fourier projector
  whose edge character factor is
  \[
  e_p(\xi\mathcal W(c,d)).
  \]

On that branch, the \(\xi\)-average in (33) is genuine, not auxiliary.

Nontrivial multiplier branches remain on the B04 tracker/prefix-resonance
route and should not be charged to (36) without their own voltage identity.

## 11. Successor

Insert (36) into the common-boundary theta / record-ladder zero-voltage
branch while retaining:
- the original reciprocal row weights inside \(b_c\);
- the exact selector word;
- the one shared B09 character;
- the endpoint-disjoint support.

The remaining typing question is whether the zero-voltage cycle projector
factorizes into the same source-target chord operator used in (32) on the
selected ladder orientation. If yes, the all-unity zero-voltage branch is
already at the target fourth-trace scale.

No scalar-eighth closure is claimed.
