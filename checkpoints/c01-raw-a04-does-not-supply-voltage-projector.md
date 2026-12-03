# C01 audit — the raw A04 eight-root covariance does **not** contain the B04 weighted-voltage projector

**Status: REFUTED final projector identity proposed after row/exact-level placement.**  
The shared-character × voltage theorem remains correct **on a genuine physical voltage carrier**.  What fails is the last attempted shortcut that inserts its \(p^{-1}\) voltage Fourier projector directly into the raw A04/B09 eight-root covariance after the row/carry Parseval identity.

This resolves the high-risk verification left by C08 checkpoint 09.

The exact A04 row/carry Parseval condition is
\[
k(c)-k(c')
=
k(d)-k(d'),
\tag{1}
\]
equivalently
\[
\boxed{
m:=k(c)-k(d)
=
k(c')-k(d').
}
\tag{2}
\]

For the two crossed physical transitions
\[
e=(c,d),
\qquad
e'=(c',d'),
\]
the modular row difference is the same
\[
\delta=g-h,
\tag{3}
\]
but the genuine B04 level-weighted voltage coordinates are
\[
\boxed{
\zeta(e)
=
\frac{\delta}{\alpha(e)-1},
\qquad
\zeta(e')
=
\frac{\delta}{\alpha(e')-1},
}
\tag{4}
\]
where
\[
\alpha(e)=\frac{j(c)}{j(d)},
\qquad
\alpha(e')=\frac{j(c')}{j(d')}.
\tag{5}
\]

Equation (2) imposes no equality between the two gap ratios in (5).
In particular,
\[
\boxed{
m(e)=m(e')
\centernot\Longrightarrow
\zeta(e)=\zeta(e').
}
\tag{6}
\]

Therefore the raw eight-root atom does not contain
\[
1_{\{\zeta(e)=\zeta(e')\}}
=
\frac1p
\sum_{\xi\in\mathbf F_p}
e_p\!\left(\xi(\zeta(e)-\zeta(e'))\right).
\tag{7}
\]

The \(p^{-1}\) in the shared-character/voltage Bessel theorem is legitimate
only **after** a real common-boundary/path return construction has supplied
an actual voltage delta.  It cannot be manufactured from A04's
cross-quotient-lift Parseval relation.

---

## 1. Exact A04 coordinates

Fix one good prime \(p\).  For a chord
\[
c=(x,y)
\]
in original row \(g\), write
\[
P(x)-P(y)=g+p\,k(c).
\tag{8}
\]

Take
\[
c,c'\in\mathcal R_g,
\qquad
d,d'\in\mathcal R_h.
\]

The original same-exact-level covariance condition is
\[
\bigl(P(c)-P(c')\bigr)
=
\bigl(P(d)-P(d')\bigr),
\]
or, after the common row residues cancel,
\[
\boxed{
k(c)-k(c')
=
k(d)-k(d').
}
\tag{9}
\]

Rearranging (9) gives (2):
\[
k(c)-k(d)
=
k(c')-k(d')
=:m.
\]

This is exactly the cross-row quotient-lift coordinate appearing in the
A04 Parseval identity
\[
\sum_K C_g(K)\overline{C_h(K)}
=
\sum_m |B_{g,h}(m)|^2.
\tag{10}
\]

Thus the physical orthogonality supplied by A04 is an
\(\ell^2_m\) identity.

---

## 2. The crossed exact levels agree, but the B04 voltage need not

For
\[
e=(c,d),
\]
the crossed exact level is
\[
\ell(e)
=
P(c)-P(d)
=
(g-h)+pm
=
\delta+pm.
\tag{11}
\]

The second crossed edge has the same exact level:
\[
\boxed{
\ell(e')=\ell(e)=\delta+pm.
}
\tag{12}
\]

This equality is useful, but it is not the B04 voltage equality.

On the p-unit gap chart put
\[
j(c)=x-y,
\qquad
j(d)=u-v,
\]
and
\[
\alpha(e)=j(c)j(d)^{-1}\pmod p.
\]

The modular multi-level B04 edge contribution used by the genuine carrier is
\[
\boxed{
\zeta(e)
=
\frac{\delta}{\alpha(e)-1}.
}
\tag{13}
\]

Even after \((g,h,m)\) are fixed, the two physical gap pairs may vary.
Hence \(\alpha(e)\) and \(\alpha(e')\) are independent of the equality (2)
except for the remaining physical algebraic constraints.

So the raw A04 atom supplies:
\[
\boxed{
\delta(e)=\delta(e'),
\qquad
m(e)=m(e'),
\qquad
\ell(e)=\ell(e'),
}
\tag{14}
\]
but not
\[
\zeta(e)=\zeta(e').
\]

---

## 3. Explicit eight-distinct counterexample

Take
\[
P(X)=X^3+X,
\qquad
p=11.
\]

Use original rows
\[
g=3,
\qquad
h=5,
\qquad
\delta=g-h\equiv9\pmod{11}.
\]

Choose
\[
c=(1,2),
\qquad
c'=(4,13),
\]
and
\[
d=(17,3),
\qquad
d'=(19,16).
\]

All eight physical roots
\[
1,2,4,13,17,3,19,16
\]
are distinct.

Their exact chord scores are
\[
P(1)-P(2)
=
-8
=
3+11(-1),
\]
\[
P(4)-P(13)
=
-2142
=
3+11(-195),
\]
\[
P(17)-P(3)
=
4900
=
5+11(445),
\]
\[
P(19)-P(16)
=
2766
=
5+11(251).
\]

Therefore
\[
k(c)=-1,
\quad
k(c')=-195,
\quad
k(d)=445,
\quad
k(d')=251.
\]

The within-row exact carry is identical:
\[
\boxed{
k(c)-k(c')
=
k(d)-k(d')
=
194.
}
\tag{15}
\]

Equivalently the exact scalar carry is
\[
t=11\cdot194=2134
\]
on both original rows.

The cross quotient-lift difference also agrees:
\[
\boxed{
k(c)-k(d)
=
k(c')-k(d')
=
-446.
}
\tag{16}
\]

Thus this is a genuine A04 Parseval atom.

Now compute the two crossed gap ratios.

For \(e=(c,d)\),
\[
j(c)=1-2=-1\equiv10,
\]
\[
j(d)=17-3=14\equiv3,
\]
so
\[
\alpha(e)
=
10/3
\equiv7\pmod{11}.
\]
Hence
\[
\boxed{
\zeta(e)
=
\frac9{7-1}
=
\frac96
\equiv7\pmod{11}.
}
\tag{17}
\]

For \(e'=(c',d')\),
\[
j(c')=4-13=-9\equiv2,
\]
\[
j(d')=19-16=3,
\]
so
\[
\alpha(e')
=
2/3
\equiv8\pmod{11}.
\]
Therefore
\[
\boxed{
\zeta(e')
=
\frac9{8-1}
=
\frac97
\equiv6\pmod{11}.
}
\tag{18}
\]

Thus
\[
\boxed{
\zeta(e)=7\ne6=\zeta(e')
}
\tag{19}
\]
despite all the exact A04 equalities (15)--(16).

The counterexample is already on the live
\[
\delta\ne0,
\qquad
\alpha,\alpha'\ne1
\]
voltage chart.

---

## 4. Exact operator consequence

Let
\[
\mathcal A
\]
be the raw A04 eight-root covariance tensor after the exact
\(\ell^2_m\) Parseval transform.

The support of \(\mathcal A\) is contained in
\[
m(e)=m(e'),
\]
not in
\[
\zeta(e)=\zeta(e').
\]

Hence the operation
\[
\mathcal A
\longmapsto
\frac1p
\sum_\xi
e_p\!\left(\xi(\zeta(e)-\zeta(e'))\right)
\mathcal A
\tag{20}
\]
is a **proper support restriction**, not an identity.

It can discard a power fraction of the raw covariance.

Therefore C08 checkpoint 09's row/exact-level placement theorem remains
correct as a conditional statement **once the physical voltage projector is
already present**, but its proposed final shortcut

> “identify the normalized voltage/character projector directly inside the
> raw eight-root A04/B09 tensor”

is false.

---

## 5. Why the shared-character/voltage theorem itself remains valid

Nothing here changes the theorem
\[
\sum_{c,\chi,\xi}
\|\widetilde B_{\chi,\xi}(c)\|^2
\le
\frac{O(1)}p
\sum_{c,d}\|a_{c,d}\|^2
\tag{21}
\]
on a genuine voltage carrier.

The failure is entirely on the **input side**.

A real path/cycle carrier supplies an exact condition
\[
\sum_i \varepsilon_i\zeta(e_i)=H,
\tag{22}
\]
so Fourier inversion in \(H\) is physical there.

In the raw A04 covariance, equation (22) is absent.

Thus the correct dependency is
\[
\boxed{
\text{raw covariance}
\;\not\Rightarrow\;
\text{voltage projector}
}
\]
but
\[
\boxed{
\text{raw covariance}
\;\to\;
\text{bounded-charge physical path carrier}
\;\Rightarrow\;
\text{voltage projector}.
}
\tag{23}
\]

---

## 6. Relation to the current global frontier

C03's latest exponent audit already says that local fixed-edge/fixed-center
fibre theorems are no longer the bottleneck.

The present audit sharpens the remaining Route-A requirement:

> coefficient placement cannot mean merely retaining rows, carries and
> Hilbert decorations in the raw A04 tensor.  It must construct a genuine
> physical B04 common-boundary/path carrier **before** the \(p^{-1}\)
> voltage average is taken.

This also explains why the weighted short-theta construction, although it
has excellent voltage dispersion, is not automatically a literal submatrix
of the raw scalar tensor: its role-switched path voltage is new structural
data.

The valid candidates remain:

1. C08's balanced **fixed-voltage edge-disjoint closed-word packing**, where
   the projector is already physical and prefix replication is absent;
2. the **fixed-edge return book**, where the prefix is frozen and the
   voltage equality is again physical;
3. a new bounded-charge covariance-to-path transfer preserving a polynomial
   fraction of the original signed coefficient mass.

No argument may insert (7) before one of these transfers.

---

## 7. Durable verdict

**PROVED**
- A04 exact-level/cross-row Parseval gives the \(m\)-direct sum exactly.
- original row pairs and exact carries can remain Hilbert coordinates.
- the shared-character/voltage spectral theorem is valid on a real voltage
  carrier.

**REFUTED**
\[
\boxed{
\text{A04 equality in }m
\Longrightarrow
\text{B04 equality in }\zeta.
}
\]

**EXPLICIT CONTROL**
the eight-distinct \(p=11\) atom in Section 3.

**NEXT**
Work only on a genuinely selected fixed-voltage carrier.  Do not pursue the
raw-tensor projector identity further.

No global STATUS.md or HANDOFF.md edit is made.
