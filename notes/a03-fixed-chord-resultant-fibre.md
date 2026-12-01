# A03 — fixed-chord resultant fibres are divisor-thin across the pinned carry fan

Status: **PROVED.**

This is the A03 interface to A05's fixed-chord multi-carry fan.

Fix one actual nonzero chord

c_*=(x_*,y_*),

and consider four-distinct records obtained by pairing it with varying
partner chords

c=(z,w)

in the +--+ orientation.  Their raw resultant is

R(c)
=
(x_*-y_*)(x_*-z)(w-y_*)(w-z)
!=0.                                                (1)

A fixed resultant has only divisor-many partner chords.  Consequently the
A05 fan, which already has polynomially many distinct carries, slopes and
determinants, is automatically polynomially broad in the raw resultant as
well.

Because every raw resultant contains the fixed factor x_*-y_*, it is useful
to strip that common factor and work with the pinned normalized resultant

rho(c)
=
R(c)/(x_*-y_*)
=
(x_*-z)(w-y_*)(w-z).                               (2)

The normalized resultant has the same divisor-thin fibre and near-minimal
multiplicative / quotient energy.

## 1. Fixed pinned resultant fibre

Fix a nonzero integer rho.

Put

A=x_*-z,
B=w-y_*,
C=w-z.

Then

ABC=rho.                                            (3)

An ordered signed factorization (A,B,C) of rho determines the partner roots:

z=x_*-A,
w=y_*+B.                                           (4)

The third factor is then forced by consistency:

C=w-z
 =
A+B-(x_*-y_*).                                     (5)

Hence every actual partner chord in the fibre rho arises from one ordered
signed three-factorization of rho, and each factorization gives at most one
partner chord.

Therefore

# {c=(z,w): rho(c)=rho}
<=
O(d_3(|rho|))
=
M^{o(1)}.                                          (6)

Equivalently, for a fixed nonzero raw resultant R,

# {c:R(c)=R}
=
M^{o(1)}.                                          (7)

No scalar level, first prime, density hypothesis or Fourier input is used.

## 2. Carry fibres are equally thin

Let

omega(c)=P(z)-P(w)

in the orientation used by the central score row, and put

t(c)=omega(c_*)-omega(c).

Once the partner chord c is known, its exact carry t(c) is known.

Thus for every fixed resultant value,

# {distinct carries t(c) with R(c)=R}
<= M^{o(1)}.                                       (8)

In particular, if a fixed-chord fan contains L distinct exact carries, then

\[
\boxed{
#\{R(c)\}
,\ #\{\rho(c)\}
\ge
L\,M^{-o(1)}.
}
\tag{9}
\]

A05's pinned multi-carry branch has

L >= n^{delta/2-o(1)},

so the same fan has

\[
\boxed{
n^{delta/2-o(1)}
}
\]

distinct pinned resultants.

## 3. Weighted fibre and energy statement

Let mu(rho) count partner chords in the pinned fan with normalized resultant
rho.  Equation (6) gives

max_rho mu(rho) <= M^{o(1)}.                      (10)

All attained rho have polynomial height in M.  Hence the same elementary
integer-factorization argument as A03 checkpoint 1 gives

\[
\boxed{
E_\times(\mu)
=
\sum_{\rho_1\rho_2=\rho_3\rho_4}
\mu(\rho_1)\mu(\rho_2)\mu(\rho_3)\mu(\rho_4)
\le
M^{o(1)}L^2.
}
\tag{11}
\]

The quotient energy is identical after cross multiplication:

\[
\boxed{
E_{\div}(\mu)
\le
M^{o(1)}L^2.
}
\tag{12}
\]

Therefore, for the distinct pinned-resultant support S,

\[
\boxed{
|S S|,\ |S/S|
\ge
M^{-o(1)}|S|^2.
}
\tag{13}
\]

So the fixed-chord fan cannot hide its many carries in a small
multiplicative carrier after the unavoidable common factor x_*-y_* is
removed.

## 4. Relation to A05's existing fan coordinates

A05 already proves on the same fixed chord c_*:

- at least n^{delta/2-o(1)} distinct exact carries;
- the same number of distinct partner gaps j_i up to bounded multiplicity;
- the same number of ordinary defects h_i=j_*-j_i;
- the same number of modular slopes r_i=j_i/j_*;
- the same number of determinant residues Omega_i up to bounded
  multiplicity.

The present note adds

- n^{delta/2-o(1)} distinct raw resultants R_i;
- n^{delta/2-o(1)} distinct normalized pinned resultants rho_i;
- near-maximal product and quotient expansion of the rho_i.

Thus one fixed physical chord now supports a genuinely multi-coordinate fan

(t_i, h_i, r_i, Omega_i, rho_i),

with polynomial support in every displayed coordinate.

## 5. What this does not close

The A08 critical-height linear obstruction shows that local injectivity or
multiplicative expansion of one arithmetic label is not enough by itself.

The new value is cross-carry bookkeeping: any future reuse dichotomy on the
A05 two-dimensional fan may use rho as a stable exact coordinate that is
already known to have divisor-thin fibres and near-minimal
multiplicative/quotient energy.

In particular, extensive repetition of a right-side comparison color across
many different carries cannot be blamed on repeated central resultants.

## 6. Next

Combine the pinned resultant coordinate with A05's carry-by-partner-row
array.

For each fixed carry t, A05 already makes several comparison colors rainbow
down the partner-row fibre.  The next A03 test is whether one comparison
resultant difference or ratio can repeat across many DIFFERENT carries once
the central rho_t values are divisor-thin and multiplicatively expanding.

If such cross-carry reuse is still possible at polynomial scale, record the
explicit algebraic obstruction; otherwise it gives the first global
two-dimensional fan code.
