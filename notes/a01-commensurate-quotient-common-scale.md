# A01 × A04 — commensurate quotient triples collapse to one common scale times a subpower ratio menu

Status: **PROVED arithmetic reduction.**  This sharpens the quotient-LCM
commensurate branch before any prime-power/root-lane analysis.

Let
\[
k_0,k_1,k_2\in\mathbf Z\setminus\{0\}
\]
be one quotient triple on a rich A04 fan.  Put
\[
m=\min_i|k_i|,
\qquad
L=\operatorname{lcm}(|k_0|,|k_1|,|k_2|),
\]
and suppose the commensurate branch satisfies
\[
\boxed{\frac{L}{m}\le Q}
\tag{1}
\]
with
\[
Q=n^{o(1)}.
\]

Let
\[
D=\gcd(|k_0|,|k_1|,|k_2|),
\qquad
k_i=D\ell_i,
\qquad
\gcd(\ell_0,\ell_1,\ell_2)=1.
\tag{2}
\]

## 1. Every normalized quotient is subpower

A04's common-divisor lemma already gives
\[
D\ge \frac m{Q^2}.
\tag{3}
\]
Since
\[
m=D\min_i|\ell_i|,
\]
equation (3) implies
\[
\boxed{
\min_i|\ell_i|\le Q^2.
}
\tag{4}
\]

Also
\[
L
=
D\,\operatorname{lcm}(|\ell_0|,|\ell_1|,|\ell_2|).
\]
Using (1) and (4),
\[
\operatorname{lcm}(|\ell_0|,|\ell_1|,|\ell_2|)
\le
Q\min_i|\ell_i|
\le
Q^3.
\tag{5}
\]
Each \(|\ell_i|\) divides this least common multiple, hence
\[
\boxed{
1\le|\ell_i|\le Q^3=n^{o(1)}
\qquad(i=0,1,2).
}
\tag{6}
\]

Thus every commensurate quotient triple has the form
\[
\boxed{
(k_0,k_1,k_2)
=
D(\ell_0,\ell_1,\ell_2)
}
\tag{7}
\]
with one common integer scale \(D\) and a primitive ratio triple of
subpower height.

This is stronger than pairwise large gcds: after removing the common scale,
there is no polynomial-size residual multiplicative freedom.

## 2. A near-full commensurate fan fixes the exact ratio triple

Fix one rich outer triple
\[
(U_0,U_1,U_2)
\]
and a near-full commensurate subfan of
\[
H=n^{2-o(1)}
\]
common inner neighbors.

A04 has already pigeonholed one common divisor
\[
D\ge n^{1-o(1)}
\]
on a subfan of the same exponent.

The number of possible primitive triples
\[
(\ell_0,\ell_1,\ell_2),
\qquad
|\ell_i|\le Q^3,
\]
is at most
\[
(2Q^3+1)^3=n^{o(1)}.
\]
Therefore another pigeonhole fixes one exact signed primitive ratio triple
\[
\boxed{
(\ell_0,\ell_1,\ell_2)
}
\tag{8}
\]
on a subfan still of size
\[
\boxed{
n^{2-o(1)}.
}
\tag{9}
\]

Hence on this subfan
\[
\boxed{
k_i(V)=D\ell_i
\qquad(i=0,1,2)
}
\tag{10}
\]
are themselves fixed exact integers.

## 3. The remaining equations are a fixed three-prime affine system

For every common neighbor \(V\),
\[
T(V)=T(U_i)-p_i(V)k_i(V).
\]
After (10),
\[
\boxed{
T(V)=T_i-D\ell_i p_i(V)
\qquad(i=0,1,2),
}
\tag{11}
\]
where
\[
T_i=T(U_i)
\]
are fixed outer pair scores.

Subtracting two equations gives
\[
\boxed{
\ell_i p_i(V)-\ell_j p_j(V)
=
\frac{T_i-T_j}{D}
=:A_{ij}.
}
\tag{12}
\]

Thus all surviving arithmetic freedom in the commensurate branch is:

- three first primes \(p_i\asymp P_0=n^{2-o(1)}\);
- one common inner pair score \(T(V)\);
- the fixed small coefficients \(\ell_i=n^{o(1)}\).

The quotient coordinate itself is no longer a large moving object.

## 4. Compatibility with the root-lane inverse

Since
\[
D\mid k_i,
\]
equation (11) implies
\[
T(V)\equiv T_i\pmod D.
\]
A04's root-lane inverse therefore applies exactly as before.

The derivative-refined A01 theorem further shows
\[
D_{\rm good}\le n^{2+o(1)}
\]
on a near-full commensurate fan, while any
\[
D\ge n^{2+\varepsilon}
\]
must carry a polynomial-size power of one fixed bad prime of the cubic.

The new ratio collapse shows that this large common scale \(D\), rather than
three unrelated quotients, is the only modulus that the remaining
prime-power analysis has to track.

## 5. What this does not prove

The affine prime system (12) can still have many prime solutions.  For
example, when \(\ell_i=\ell_j=1\), it asks for prime pairs at one fixed
difference.  No unproved prime-tuple estimate is used here.

Likewise, fixing the quotient triple does not by itself reduce the physical
inner-pair fibre below the existing CRT bound.

The gain is structural: every near-full quotient-commensurate fan is
reduced to one common physical modulus \(D\) and one bounded-height rational
shape \((\ell_0:\ell_1:\ell_2)\).

The next arithmetic split can therefore be performed solely on \(D\):

1. fixed-bad-prime high-power ramification;
2. generic moderate
   \[
   n^{1-o(1)}\le D\le n^{2+o(1)}.
   \]
