# C01 checkpoint — the broad-score carrier is a genuine weighted Young near-extremizer on the low-energy branch

**Status: PROVED weighted Young-saturation dichotomy. Scalar eighth remains OPEN.**

The previous two checkpoints construct a genuine nonzero broad-score physical
carrier and audit its original reciprocal-row normalization.

Let
\[
f_{\rm car}(C,A,B)\ge0
\]
be the pushed A01 three-code submeasure consisting only of the constructed
Cartesian records
\[
q_{a,b}=(x_a,x_b,w_b,w_a),
\qquad
a,b\in Y,\quad a\ne b,
\]
with their **actual** A01 weights
\[
\frac1{n^2N_{g(a,b)}}.
\]

Write
\[
\mu=\|f_{\rm car}\|_1.
\]

This note proves that the carrier also nearly saturates the first
non-isometric Young step
\[
f\mapsto f*\widetilde f
\]
whenever the endpoint-score set
\[
X=\{x_a^3:a\in Y\}
\]
has Sidon-scale additive energy.

More precisely, if
\[
E^+(X)=K_Er^2,
\qquad r=|Y|,\quad n=2r,
\]
then
\[
\boxed{
\frac{
\|f_{\rm car}*\widetilde f_{\rm car}\|_2^2
}{
\|f_{\rm car}\|_1^2\|f_{\rm car}\|_2^2
}
\gg
K_E^{-1}.
}
\tag{1}
\]

Hence
\[
K_E=r^{o(1)}
\]
implies a genuine physical, row-normalized
\[
\boxed{
r^{-o(1)}
}
\]
Young-saturation ratio.

Thus C08's three-code BSG equality branch is not merely an abstract
finite-group possibility: on the low-energy side of the exact row audit,
it is realized by a physical cubic carrier at the correct original weight
scale.

---

## 1. Support difference set is only O(n^2)

The carrier support is
\[
\operatorname{supp}f_{\rm car}
\subset
\{1\}\times Y\times Y.
\]

The construction gives
\[
Y\subset I
\]
for one cyclic interval of length
\[
m=\lfloor\sqrt p\rfloor
\asymp r.
\]

Therefore
\[
|Y-Y|\le2m-1=O(r)
\]
and
\[
\boxed{
|\operatorname{supp}(f_{\rm car}*\widetilde f_{\rm car})|
\le
|Y-Y|^2
\ll r^2
\asymp n^2.
}
\tag{2}
\]

Deleting the diagonal \(a=b\) only reduces the support.

Let
\[
D_{\rm diff}
=
|\operatorname{supp}(f_{\rm car}*\widetilde f_{\rm car})|.
\]

Then
\[
D_{\rm diff}\ll n^2.
\tag{3}
\]

---

## 2. Cauchy lower bound for the autocorrelation energy

Put
\[
b=f_{\rm car}*\widetilde f_{\rm car}.
\]

Because \(f_{\rm car}\ge0\),
\[
\|b\|_1
=
\|f_{\rm car}\|_1^2
=
\mu^2.
\tag{4}
\]

Cauchy on the support of \(b\) gives
\[
\|b\|_2^2
\ge
\frac{\|b\|_1^2}{D_{\rm diff}}
=
\boxed{
\frac{\mu^4}{D_{\rm diff}}.
}
\tag{5}
\]

This uses only the actual low-doubling support, not a uniform-weight
approximation.

---

## 3. True atom cap controls the input L2 norm

Every physical conditional record carries
\[
\frac1{n^2N_g}
\le
\boxed{\beta:=n^{-2}}.
\tag{6}
\]

After pushing to three-code space, several records could in principle land
on one code value.  On this constructed Cartesian subfamily there is exactly
one selected record for every off-diagonal pair \((a,b)\), so its code
atom has the same weight.

Therefore
\[
\|f_{\rm car}\|_\infty\le\beta.
\]

Consequently
\[
\boxed{
\|f_{\rm car}\|_2^2
\le
\beta\mu.
}
\tag{7}
\]

---

## 4. Young saturation is bounded below by the carrier mass

Define the normalized Young ratio
\[
\mathfrak Y
=
\frac{
\|f_{\rm car}*\widetilde f_{\rm car}\|_2^2
}{
\|f_{\rm car}\|_1^2
\|f_{\rm car}\|_2^2
}.
\tag{8}
\]

Young's inequality gives
\[
\mathfrak Y\le1.
\]

Using (5) and (7),
\[
\mathfrak Y
\ge
\frac{\mu^4/D_{\rm diff}}
{\mu^2\beta\mu}
=
\boxed{
\frac{\mu}{\beta D_{\rm diff}}.
}
\tag{9}
\]

Since
\[
\beta=n^{-2}
\]
and
\[
D_{\rm diff}\ll n^2,
\]
we obtain
\[
\boxed{
\mathfrak Y\gg\mu.
}
\tag{10}
\]

Thus the first difference-state map loses at most the same scale already
present in the genuine row-normalized mass of this carrier.

---

## 5. Insert the exact row-energy lower bound

The row-weight audit proves
\[
\mu
\ge
\frac{(r-1)^2}{16E^+(X)}.
\tag{11}
\]

Writing
\[
E^+(X)=K_Er^2,
\]
\[
\mu
\ge
\frac{(1-1/r)^2}{16K_E}.
\tag{12}
\]

Combining with (10),
\[
\boxed{
\mathfrak Y
\gg
K_E^{-1}.
}
\tag{13}
\]

This proves (1).

Therefore:

### Low-energy endpoint scores

If
\[
E^+(X)=r^{2+o(1)},
\]
then
\[
\boxed{
\mathfrak Y=r^{-o(1)}.
}
\tag{14}
\]

The physical weighted carrier is a genuine near-extremizer of C08's first
Young step.

### High-energy endpoint scores

If the carrier fails to nearly saturate Young by a fixed power, then the
row-audit already forces
\[
E^+(X)\ge r^{2+\delta-o(1)}
\]
for some fixed \(\delta>0\), and BSG extracts a large low-doubling subset of
\(X\).

Since \(Y\) itself has absolute-constant doubling, this produces
simultaneous additive structure in the algebraically linked coordinates
\[
x^3\in X,
\qquad
3(x^2+w^2)\in Y,
\qquad
x^3+w^3=1.
\]

So either branch is genuinely structured.

---

## 6. Finite regression

The companion regression evaluates the exact pushed carrier weights and the
literal Young ratio
\[
\mathfrak Y
=
\frac{\|f*\widetilde f\|_2^2}
{\|f\|_1^2\|f\|_2^2}
\]
on the same retained-prime fixtures.

Observed values:

- \(p=1019\): \(\mathfrak Y\approx0.158\);
- \(p=2039\): \(\mathfrak Y\approx0.119\);
- \(p=5003\): \(\mathfrak Y\approx0.124\);
- \(p=10007\): \(\mathfrak Y\approx0.109\).

The corresponding endpoint-score energy factors
\[
E^+(X)/r^2
\]
are approximately
\[
2.23,\ 2.25,\ 2.29,\ 2.34.
\]

These are finite checks, not an asymptotic energy theorem.  They show that
the physical carrier behaves exactly like the low-energy branch predicted
by (13).

---

## 7. Consequence for C08/C01 routing

The following sequence of possible shortcuts is now ruled out:

1. **Support geometry kills broad score:** false.
2. **S3 monodromy kills low doubling:** false.
3. **Original reciprocal row weights kill the carrier automatically:** false
   unless they force high additive energy in \(X\).
4. **The first Young map has an automatic fixed-power saving on physical
   broad-score carriers:** false on the low-energy branch.

Therefore a final proof must use structure that is still absent from this
positive three-code measure:

- the genuine centered nonprincipal native character;
- exact integer carry/lift provenance;
- crossed B09/voltage modulation;
- or an arithmetic theorem excluding simultaneous low-energy \(X\) and
  low-doubling \(Y\) on the score-one algebraic relation.

No global STATUS.md / HANDOFF.md edit is made.
