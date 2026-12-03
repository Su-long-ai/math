# C01 checkpoint — the broad-score weighted Young control is nevertheless target-safe for the centered native product variance

**Status: PROVED sharp signed negative control. Scalar eighth remains OPEN globally.**

The preceding checkpoints construct a genuine physical nonzero broad-score
carrier which can retain subpower/constant original row-normalized mass and,
on the low-energy endpoint-score branch, nearly saturate the first Young map
\[
f\mapsto f*\widetilde f.
\]

This note proves that the same construction does **not** produce a scalar
counterexample.

By choosing the potential interval with a slightly smaller fixed constant
multiple of \(\sqrt p\), the genuine native product label
\[
c=(A-A')(B-B')
\]
has only divisor-scale fixed fibres.  The true atom cap
\[
b_q\le n^{-2}
\]
then gives
\[
\boxed{
\sum_{c\ne0}|N_{0,c}|^2
\le
n^{-2+o(1)}.
}
\tag{1}
\]

Since the centered nonprincipal variance is smaller than the positive product
energy,
\[
\boxed{
\sum_{c\ne0}
|N_{0,c}-\bar N_0|^2
\le
n^{-2+o(1)}.
}
\tag{2}
\]

Thus the control family demonstrates exactly the desired distinction:

\[
\boxed{
\text{positive three-code Young near-extremizer}
\quad\not\Rightarrow\quad
\text{signed native-variance obstruction}.
}
\]

The missing scalar theorem really is a native product-label mixing theorem,
not a stronger positive BSG/support theorem.

---

## 1. Shorten the potential interval without changing the critical exponent

For the pure-cubic score-one construction, the full potential image
\[
\mathcal Y
=
\{3(x^2+w^2):x^3+w^3=1\}
\]
has
\[
|\mathcal Y|\ge p/6.
\]

Fix any absolute
\[
0<c_0<1/\sqrt2
\]
and put
\[
m=\lfloor c_0\sqrt p\rfloor.
\tag{3}
\]

Averaging over all cyclic translates of an interval of length \(m\) gives one
interval \(I\) with
\[
|\mathcal Y\cap I|
\ge
\frac{m|\mathcal Y|}{p}
\ge
m/6.
\tag{4}
\]

After deleting the unique possible diagonal pair, choose one physical
score-one pair per surviving potential.

As before, distinct selected potentials give mutually endpoint-disjoint pair
vertices.  Hence
\[
r:=|Y|\asymp m\asymp\sqrt p,
\qquad
n=2r\asymp\sqrt p,
\]
and the Cartesian score-one carrier still has
\[
\Theta(r^2)=\Theta(p)=\Theta(n^2)
\]
four-distinct physical records.

All preceding support and row-weight statements remain valid up to changed
absolute constants.

Choose, for definiteness,
\[
c_0=1/3.
\]
Then
\[
\boxed{
2m^2<p
}
\tag{5}
\]
for all sufficiently large \(p\).

---

## 2. Lift potential differences to short signed integers

Translate the cyclic interval \(I\) to
\[
\{0,1,\ldots,m-1\}.
\]
Translation does not change any potential differences.

For
\[
a,a'\in Y,
\]
let
\[
u=a-a'
\]
be represented by the unique integer in
\[
-(m-1)\le u\le m-1.
\tag{6}
\]

Likewise, for
\[
b,b'\in Y,
\]
write
\[
v=b-b'
\]
in the same signed interval.

Then
\[
|uv|<(m-1)^2<m^2.
\tag{7}
\]

If two nonzero native products are congruent modulo \(p\),
\[
uv\equiv u'v'\pmod p,
\]
then
\[
|uv-u'v'|<2m^2<p
\]
by (5).  Therefore
\[
\boxed{
uv\equiv u'v'\pmod p
\Longrightarrow
uv=u'v'
\quad\text{as integers}.
}
\tag{8}
\]

So the fixed-product fibres have **no modular aliasing**.

---

## 3. Unweighted fixed-product fibre is divisor-scale

Let
\[
r_Y(u)
=
\#\{(a,a')\in Y^2:a-a'=u\}.
\]

Trivially
\[
r_Y(u)\le r\le m.
\tag{9}
\]

For one nonzero integer
\[
c,
\qquad |c|<m^2,
\]
the number of ordered code-point pairs
\[
((a,b),(a',b'))
\]
with
\[
(a-a')(b-b')=c
\]
is at most
\[
\sum_{uv=c}r_Y(u)r_Y(v).
\tag{10}
\]

The number of ordered signed factor pairs
\[
uv=c
\]
is
\[
O(\tau(|c|)),
\]
where \(\tau\) is the divisor function.

Hence
\[
\boxed{
R_c^{\rm unw}
\le
m^2\,\tau(|c|)
\le
m^{2+o(1)}
=
n^{2+o(1)}.
}
\tag{11}
\]

The off-diagonal restrictions defining the physical carrier can only reduce
this count.

---

## 4. Insert the genuine record atom cap

Every selected physical code point carries its actual A01 weight
\[
0\le f_z\le
\boxed{
\beta=n^{-2}.
}
\tag{12}
\]

For fixed nonzero native product \(c\), let
\[
N_{0,c}^{\rm car}
=
\sum_{\substack{z,z'\\
C_z-C_{z'}=0\\
(A_z-A_{z'})(B_z-B_{z'})=c}}
f_zf_{z'}.
\tag{13}
\]

All carrier code points have \(C=1\), so the score-difference is indeed
\[
\tau=0.
\]

Using (11)--(12),
\[
N_{0,c}^{\rm car}
\le
\beta^2R_c^{\rm unw}
\le
n^{-4}\,n^{2+o(1)}
=
\boxed{
n^{-2+o(1)}.
}
\tag{14}
\]

Also
\[
\sum_{c\ne0}N_{0,c}^{\rm car}
\le
\left(\sum_z f_z\right)^2
\le1.
\tag{15}
\]

Therefore
\[
\begin{aligned}
\sum_{c\ne0}
|N_{0,c}^{\rm car}|^2
&\le
\left(\max_{c\ne0}N_{0,c}^{\rm car}\right)
\sum_{c\ne0}N_{0,c}^{\rm car}\\
&\le
\boxed{
n^{-2+o(1)}.
}
\end{aligned}
\tag{16}
\]

This is (1).

---

## 5. Centering only improves the estimate

A01's exact live nonprincipal quantity on the \(\tau=0\) block is
\[
\sum_{c\ne0}
\left|
N_{0,c}^{\rm car}
-
\frac1{p-1}
\sum_{c'}N_{0,c'}^{\rm car}
\right|^2.
\]

Equivalently, multiplicative Parseval subtracts the principal product mode.
Therefore
\[
\boxed{
\operatorname{Var}_{c\ne0}(N_{0,c}^{\rm car})
\le
\sum_{c\ne0}|N_{0,c}^{\rm car}|^2
\le
n^{-2+o(1)}.
}
\tag{17}
\]

So the control is target-safe even **before** exploiting the negative
principal correction quantitatively.

---

## 6. Sharp interpretation

On the same family one may simultaneously have:

1. critical-size physical support
   \[
   |\operatorname{supp}f_{\rm car}|
   =\Theta(n^2);
   \]
2. absolute-constant three-code doubling;
3. genuine row-normalized mass
   \[
   \|f_{\rm car}\|_1=n^{-o(1)}
   \]
   on the low-energy endpoint-score branch;
4. Young saturation ratio
   \[
   \frac{\|f_{\rm car}*\widetilde f_{\rm car}\|_2^2}
   {\|f_{\rm car}\|_1^2\|f_{\rm car}\|_2^2}
   =
   n^{-o(1)};
   \]
5. yet the exact native nonprincipal variance is only
   \[
   \boxed{
   n^{-2+o(1)}.
   }
   \]

Therefore C08's positive BSG inverse is necessarily insufficient by itself:
it detects a genuine equality mechanism of the first positive map, but that
mechanism can be completely harmless after the same physical
multiplicative-character centering that defines C01's live scalar block.

This makes the owner target sharper:

> on a general critical low-doubling three-code carrier, retain the native
> product label through the BSG/row synthesis and prove an analogue of the
> divisor-scale fixed-product fibre (14), or isolate the physical mechanism
> that prevents such dispersion.

---

## 7. Finite regression

The companion regression reruns the pure-cubic construction with
\[
m=\lfloor\sqrt p/3\rfloor
\]
and checks:

- critical \(\Theta(\sqrt p)\) selected potential count up to constants;
- endpoint-disjoint score-one pair selection;
- actual reciprocal-row weights;
- no modular product aliasing;
- exact fixed-product fibre counts;
- positive native product energy;
- centered native variance.

On the tested retained primes the centered variance is at or below the
predicted \(n^{-2}\) scale.

No global STATUS.md / HANDOFF edit is made.
