# A08: taxicab amplification is quantitatively harmless

Status: **PROVED replacement theorem.**

The previous A08 checkpoint showed that taxicab identities give extremely
robust local countermodels: many records can share one exact nonzero level,
carry a generic first-prime mark, satisfy the full public predicate and survive
all elementary resultant cleanups.

This note proves the complementary quantitative fact:

> **Taxicab amplification can never violate an (M^eta n) fixed-level
> bound.**

Thus the taxicab family is a genuine local obstruction but not a candidate
heavy-level counterexample.

## 1. Divisor injection for two-cube representations

Let
[
T=u_i^3+v_i^3,qquad 1le u_ile v_i,
]
have (k) distinct unordered positive representations.

For each representation set
[
r_i=u_i+v_i.
]
Then
[
T=(u_i+v_i)(u_i^2-u_iv_i+v_i^2)
  =r_i(r_i^2-3u_iv_i),
]
so
[
r_imid T. 	ag{1}
]

Moreover the map
[
{u_i,v_i}longmapsto r_i
]
is injective.  Indeed, if two representations have the same sum (r), then
[
u_iv_i
=
rac{r^2-T/r}{3}
]
is also forced.  The unordered pair ({u_i,v_i}) is then the set of roots
of
[
X^2-rX+u_iv_i=0,
]
and is uniquely determined.

Therefore
[
oxed{kle 	au(T),} 	ag{2}
]
where (	au) is the divisor function.

This is the exact arithmetic reason taxicab multiplicity is only a
subpower phenomenon.

## 2. Conversion to ambient scale

Let
[
H=max_i{u_i,v_i}.
]
Since every representation sums to (T),
[
H^3le Tle2H^3. 	ag{3}
]
The standard divisor bound says that for every (arepsilon>0),
[
	au(T)ll_arepsilon T^arepsilon.
]
Combining with (2)--(3), and reparameterizing (arepsilon), gives

[
oxed{
kll_eta H^eta
qquad	ext{for every }eta>0.
} 	ag{4}
]

Any scaled taxicab amplifier has ambient maximum (Mge H), so also
[
kll_eta M^eta. 	ag{5}
]

No information about the particular taxicab construction is needed.  This
applies to **every** positive (k)-way two-cube identity.

## 3. Consequence for the A08 common-level amplifier

The previous checkpoint starts from (k) representations and, using two
scales (A,B), forms
[
C_{ij}=(Au_i,;Bu_j,;Bv_j,;Av_i),
qquad i
e j.
]
With generic scale separation all (4k) scaled input roots are distinct, so
[
n=4k. 	ag{6}
]
The common nonzero level contains
[
c_t=k(k-1) 	ag{7}
]
such ordered four-root records.

Hence
[
c_t
=
rac{k-1}{4},n
le
rac{	au(T)}4,n.
]
By (5),
[
oxed{
c_tll_eta M^eta n
qquad	ext{for every }eta>0.
} 	ag{8}
]

This is exactly the generic fixed-level scale sought elsewhere in the
repository.

The taxicab amplifier can make the constant-complexity local geometry as bad
as desired, but its record excess over (n) is only a divisor-function loss.

## 4. Stronger density consequence

If the input consists only of the amplified taxicab roots, then
[
n=4kll_eta M^eta
]
for every (eta>0).  Thus this family is asymptotically much sparser than
the critical density regime
[
n>M^{arepsilon_0}
]
for any fixed positive (arepsilon_0).

One can pad the input with unrelated filler roots to enter a denser regime,
but that does not increase the taxicab common-level record count.  After
padding, (8) becomes even further from the heavy threshold.

Therefore the A08.3 obstruction cannot be upgraded to a heavy-level
counterexample merely by using taxicab identities with more and more
representations.

## 5. Exact six-way certificate

For
[
T=24153319581254312065344
]
used in A08.3, the six representation sums are
[
29488368, 31958976, 37176768, 43311276, 44082948, 44514288.
]
They are six distinct divisors of (T), as predicted by (1).

An exact factorization is
[
T
=
2^6 3^3 7^4 13cdot19cdot43cdot73cdot79^3cdot97cdot157,
]
so
[
	au(T)=35840.
]
The actual six-way multiplicity is tiny compared with this general divisor
ceiling; the point of (2) is its uniform asymptotic form, not sharpness for
this particular number.

## 6. What this settles

A08 has now both sides of the taxicab question.

**Local statement: false.**
A common nonzero level with many generic prime-marked records can survive all
current local resultant cuts.

**Quantitative heavy statement: harmless.**
Any such construction obtained from (k) representations of one positive
two-cube sum satisfies
[
c_tll_eta M^eta n.
]

So the strongest correct replacement is:

> **Any genuine heavy-level obstruction must use a mechanism not reducible to
> repeated positive two-cube representations of one integer.**

In particular, future A08 effort should target changing chord scores,
direction-dispersed configurations, or cross-record incidence patterns rather
than larger taxicab tables.

## 7. Next target

Absorb the latest A07 three-product fixed-level dispersion result and test the
next plausible forcing statement:

- after fixed-value fibres of the three chord products are paid,
- can a joint low-energy / low-incidence image of those products still support
  a heavy public level?

A08 should now look for exact countermodels to **joint** product-incidence
claims.  A one-coordinate or repeated-taxicab obstruction has been exhausted.
