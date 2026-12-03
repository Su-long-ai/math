# C01 checkpoint — the second additive B04 voltage is not an existing \((t,\zeta,\nu)\) spectral reindexing

**Status: PROVED exact clean-support no-go for the simplest \(m=5\) spectral reuse. Scalar eighth remains OPEN.**

The fixed-order return analysis shows:

- \(m=2\): the first-return coefficient is exactly the already-retained multilevel B04 voltage, so its return-Sidon Fourier moment is legally placed in the existing additive frequency;
- \(m=5\): the first-return coefficient is the difference of the second additive B04 voltage
  \[
  E(F)=c_5(F)+c_2(F)^2.
  \]

A tempting next shortcut is that, once the exact crossed level \(t\), the first multilevel voltage \(\zeta\), and the genuine one-character B09 quotient holonomy
\[
\nu=\lambda/\mu
\]
are fixed, the second edge voltage might already be determined.  Then \(m=5\) would be only a bounded change of coordinates inside the existing physical spectral state.

This is false even on a completely clean first-prime fixture.

For
\[
P(X)=X^3+X,\qquad p=47\equiv11\pmod{12},
\]
take the fixed source chord
\[
c=(0,1).
\]

There are two endpoint-disjoint target chords
\[
d_+=(2,13),\qquad d_-=(34,45)
\]
such that **all** of the following agree:

\[
\boxed{
t(c,d_+)=t(c,d_-)=36,
}
\tag{1}
\]

\[
\boxed{
\zeta(c,d_+)=\zeta(c,d_-)=45,
}
\tag{2}
\]

\[
\boxed{
\nu(c,d_+)=\nu(c,d_-)=27,
}
\tag{3}
\]

while their second additive edge voltages are different:

\[
\boxed{
E_2(c,d_+)=46,\qquad
E_2(c,d_-)=28.
}
\tag{4}
\]

Moreover the six physical roots
\[
0,1,2,13,34,45
\]
have pairwise distinct \(P\)-values modulo \(47\), so the example lies on a cleaned injective root core.

Therefore:

\[
\boxed{
E_2
\text{ is not a deterministic function of }
(\text{source},t,\zeta,\nu).
}
\tag{5}
\]

In particular the \(m=5\) return coordinate is **not** obtained from the existing additive-voltage \(\times\) quotient-character spectral state by an exact unitary reindexing.

The obstruction is the natural reflected-target two-sheet: the two targets have the same gap and opposite midpoints.  Exact level and first voltage are even in that midpoint; on this live source the quotient holonomy also fails to distinguish the two sheets, whereas the second voltage is linear in the target midpoint and separates them.

This does not rule out a more elaborate bounded-sheet transfer after retaining one additional already-physical vertex label.  It does rule out treating \(m=5\) as already spectrally placed in \((\zeta,\nu)\) alone.

---

## 1. Exact formulas

For a source chord
\[
c=(x,y)
\]
and target chord
\[
d=(z,w),
\]
put
\[
j=x-y,\qquad q=z-w,
\]
and
\[
G(c)=P(x)-P(y),\qquad G(d)=P(z)-P(w).
\]

The crossed exact level is
\[
t=G(c)-G(d).
\]

The genuine first multilevel voltage used by the current C04/C07 operator is
\[
\boxed{
\zeta(c,d)=t\,\frac{q}{j-q}.
}
\tag{6}
\]

The paired B09 quotient phase is
\[
\nu(c,d)=\lambda(c,d)/\mu(c,d),
\]
with
\[
\lambda
=
\frac{Q(z,w)}{Q(x,y)}-\frac qj,
\qquad
Q(a,b)=a^2+ab+b^2+1,
\tag{7}
\]
and
\[
\mu
=
\frac{
(z-x)Q(w,y)-(w-y)Q(z,x)
}{
(z-x)Q(z,x)
}.
\tag{8}
\]

For the second all-unity B04 edge voltage, use the orientation
\[
(D,C,A,B)=(w,z,x,y).
\]
Then
\[
r=C-D=q,\qquad
j=A-B=x-y,
\qquad
h=j-r=j-q,
\]
and the normalized second additive edge voltage is
\[
\boxed{
E_2(c,d)
=
\frac{
j q\bigl((x+y)-(z+w)\bigr)
}{
(j-q)^3
}.
}
\tag{9}
\]

The omitted common factor \(-81a^4t^2\) is fixed and nonzero on one exact-level branch, so it does not affect equality or inequality of the second-voltage values.

---

## 2. The source and the reflected target pair

Take
\[
c=(0,1).
\]
Then
\[
j=-1=46\pmod{47},
\]
\[
G(c)=P(0)-P(1)=-2=45,
\]
and
\[
Q(0,1)=2.
\]

The two targets are
\[
d_+=(2,13),
\qquad
d_-=(34,45).
\]

Their gaps agree:
\[
2-13=34-45=-11=36.
\tag{10}
\]

Their sums are opposite:
\[
2+13=15,
\qquad
34+45=79=32=-15\pmod{47}.
\tag{11}
\]

Thus they are exactly the two midpoint-reflection sheets at fixed target gap.

Their divided cubic scores also agree:
\[
Q(2,13)=Q(34,45)=12.
\tag{12}
\]

Their physical chord scores agree:
\[
G(d_+)=G(d_-)=9.
\tag{13}
\]

Hence the crossed exact level is the same:
\[
t=45-9=36.
\]

---

## 3. First voltage agrees

Using (6),
\[
\zeta
=
36\cdot
\frac{36}{46-36}
=
36^2\cdot10^{-1}.
\]

Modulo \(47\),
\[
36^2=27,\qquad 10^{-1}=33,
\]
so
\[
\boxed{\zeta=45}
\]
for both targets.

---

## 4. The physical quotient holonomy also agrees

Equation (7) gives for both targets
\[
\lambda
=
12\cdot2^{-1}
-
36\cdot46^{-1}
=
42.
\tag{14}
\]

Direct substitution into (8) gives
\[
\mu(c,d_+)=\mu(c,d_-)=12.
\tag{15}
\]

Therefore
\[
\boxed{
\nu
=
42\cdot12^{-1}
=
27
}
\tag{16}
\]
for both reflected targets.

All denominators and both phase arguments are nonzero.

---

## 5. The second voltage separates the sheets

For \(d_+\),
\[
(x+y)-(z+w)
=
1-15
=
-14
=
33.
\]
For \(d_-\),
\[
(x+y)-(z+w)
=
1-32
=
-31
=
16.
\]

The common prefactor in (9) is
\[
j q (j-q)^{-3}
=
46\cdot36\cdot10^{-3}.
\]

Thus
\[
\boxed{
E_2(c,d_+)=46,
\qquad
E_2(c,d_-)=28.
}
\tag{17}
\]

They are distinct.

---

## 6. Clean-root audit

The six roots have scores

\[
\begin{array}{c|cccccc}
r&0&1&2&13&34&45\\
\hline
P(r)&0&2&10&1&46&37
\end{array}
\]
modulo \(47\).

All six values are distinct.  Hence the fixture survives the usual injective first-prime root-core cleanup.  Each source-target transition also has four distinct physical roots.

---

## 7. Structural meaning: the missing reflection bit

Write a target chord at fixed gap \(q\) as
\[
d_m=
\left(m+\frac q2,m-\frac q2\right).
\]

For a depressed cubic,
\[
G(d_m)
=
\frac q4
\left(q^2+4\kappa+12m^2\right),
\tag{18}
\]
so the exact target chord score, and therefore the crossed level \(t\), depends only on \(m^2\).

At fixed source and fixed \(t\), equation (6) shows that \(\zeta\) depends only on the target gap \(q\), hence is also invariant under
\[
m\mapsto -m.
\]

The first B09 phase \(\lambda\) is likewise even in \(m\), because \(Q(d_m)\) depends only on \(m^2\).

The second voltage instead satisfies
\[
E_2(c,d_m)
=
\mathrm{const}\cdot
\bigl((x+y)-2m\bigr),
\tag{19}
\]
and hence
\[
E_2(c,d_m)-E_2(c,d_{-m})
=
-4m\cdot
\frac{jq}{(j-q)^3}.
\tag{20}
\]

On the clean chart this is nonzero whenever \(m\ne0\).

Thus the second voltage is precisely capable of detecting a reflection sheet which the existing exact level / first voltage may not see.  The fixture above shows that the quotient holonomy can also be blind to this sheet.

---

## 8. Consequence for the \(m=5\) return branch

The existing return-Sidon fourth moment is ready once the first-return coefficient is inserted into a **legitimate existing additive frequency**.

For \(m=2\), this is already true.

For \(m=5\), equations (1)--(4) prove that the current physical spectral state
\[
(t,\zeta,\nu)
\]
does not determine the second additive voltage, even after the source chord is fixed.

Therefore there is no exact change of variables
\[
(t,\zeta,\nu)
\longleftrightarrow
(t,\zeta,E_2)
\]
and no unitary reindexing of the existing spectral transform which simply turns its additive frequency into the \(m=5\) return frequency.

The next possible repair must retain one more **already-physical** label which separates the reflection sheets, or else use \(E_2\) only as a deterministic conflict colour rather than counting a new Fourier normalization.

A natural candidate to test next is the true native split-product / cofactor state already present in the scalar expansion; no new auxiliary projector should be introduced.

No global STATUS.md or HANDOFF.md edit is made.
