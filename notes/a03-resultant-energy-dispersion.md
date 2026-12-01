# A03 — Resultant energy dispersion: multiplicative rigidity, gcd tails, and the square normal form

Work on the marked four-distinct records
r=(x,y,z,w) in A^4 with
t=P(x)-P(y)-P(z)+P(w),
h=x-y-z+w,
q=x^2-y^2-z^2+w^2,
and
R=(x-y)(x-z)(w-y)(w-z) != 0.

Write P(X)=aX^3+bX^2+cX+d with a != 0. All marked multiplicities are dominated by the full multiplicities. As usual M ~ n^2, n=|A|, and powers M^eta may absorb divisor functions after shrinking the internal eta.

This note settles two candidate A03 mechanisms and isolates the surviving one:

- multiplicative energy / quotient energy of the raw nonzero resultants is automatically near-minimal;
- a top absolute-gcd tail has a clean global bound;
- after a coefficient-dependent linear change of the square defect, the raw resultant is a square plus a quartic row constant;
- every nonresonant fixed (t,h,h',R-R') fibre is divisor-sized;
- the only failure of that divisor bound is the exact square resonance X'=+/-X, whose entire scalar-collision mass is fifth scale by the existing two-phase moment theorem.

Thus repeated quotients and low-dimensional multiplicative structure are not a viable high-branch obstruction. The genuine remaining A03 problem is additive coupling across different ordinary-defect rows.

## 1. Weighted multiplicative and quotient energy are near-minimal

For a fixed scalar level t, put mu_t(R) for the marked multiplicity at resultant R and m_t=sum_R mu_t(R). The fixed-resultant theorem gives

max_{R != 0} mu_t(R) << M^eta.   (1)

Also |R| <= M^4.

Define the weighted multiplicative energy

E_x(t)= sum_{R1 R2 = R3 R4} mu_t(R1)mu_t(R2)mu_t(R3)mu_t(R4).   (2)

For a nonzero integer N, let

A_t(N)=sum_{R1 R2=N} mu_t(R1)mu_t(R2).

Since |N| <= M^8, the number of ordered signed factorizations R1 R2=N is at most 2 tau(|N|) << M^eta. Combining this with (1),

max_N A_t(N) << M^eta.   (3)

On the other hand sum_N A_t(N)=m_t^2. Therefore

E_x(t)=sum_N A_t(N)^2 << M^eta m_t^2.   (4)

The quotient energy is

E_div(t)=sum_{R1/R2=R3/R4} mu_t(R1)mu_t(R2)mu_t(R3)mu_t(R4).   (5)

All resultants are nonzero, and cross-multiplication gives R1 R4=R3 R2. Relabelling the second and fourth variables is a weight-preserving bijection with (2), hence

E_div(t)=E_x(t) << M^eta m_t^2.   (6)

Summing over scalar levels,

sum_t E_x(t) + sum_t E_div(t) << M^eta sum_t m_t^2.   (7)

Thus these 16-root energies cost only a subpower multiple of the original scalar eighth mass.

### Consequence: product and quotient sets are essentially maximal

For any set S of distinct nonzero resultants at one scalar level, the unweighted form of (4) gives

E_x(S) << M^eta |S|^2.

By Cauchy,

|S*S|, |S/S| >> M^(-eta) |S|^2.   (8)

So a polynomial-sized resultant set cannot be a small-doubling multiplicative progression. In particular a Balog-Szemeredi route whose input is large multiplicative energy of the surviving resultants has no high branch to exploit: the integer height and fixed-resultant fibre theorem already force almost maximal multiplicative expansion.

This is the first A03 candidate that is genuinely refuted as a possible carrier of the residual.

## 2. A sharp elementary tail for absolute common gcd

For g>=1 define

A_t(g)=sum_{g|R} mu_t(R).

Let C_t(G) be the weighted number of ordered pairs at level t with gcd(|R|,|R'|)>=G. Every such pair is counted by the divisor g=gcd(|R|,|R'|), so

C_t(G) <= sum_{g>=G} A_t(g)^2.   (9)

There are at most 2M^4/g nonzero signed multiples of g in the resultant range. Using (1),

A_t(g) << M^eta min(m_t,M^4/g).   (10)

Also

sum_{g>=1} A_t(g)
= sum_R mu_t(R) tau(|R|)
<< M^eta m_t.   (11)

Hence

C_t(G) << M^eta m_t min(m_t,M^4/G).   (12)

Since sum_t m_t <= n^4,

sum_t C_t(G) << M^eta M^4 n^4 / G.   (13)

For a hypothetical scalar excess T>=n^(5+delta), (13) permits the additional trimming

gcd(|R|,|R'|) < M^4 / n^(1+delta-o(1))   (14)

at power-smaller cost. This is an absolute gcd ceiling, complementary to the already-paid relative reduced-cofactor condition

min(|R|,|R'|)/gcd(|R|,|R'|) > n^(1+delta/2-o(1)).

The middle gcd regime remains open; (12) by itself does not close it.

## 3. Exact square normal form for the resultant

The four-point identity and the scalar equation are

h^4+3q^2-4h ell_3=12R,
a ell_3=t-bq-ch.

Multiply after eliminating ell_3. With

X=3a q+2b h   (15)

and

C_t(h)=3a^2 h^4 +(12ac-4b^2)h^2 -12a t h,   (16)

one obtains the exact identity

36a^2 R = X^2 + C_t(h).   (17)

Thus, at fixed scalar level and ordinary-defect row, the resultant is an affine image of a perfect square. No approximation or positivity assumption is used.

For two records at the same scalar level, with labels (h,q,R,X) and (h',q',R',X'), put Delta=R-R'. Then

(X-X')(X+X')
=
36a^2 Delta - C_t(h) + C_t(h').   (18)

## 4. Every nonresonant fixed row-pair difference fibre is divisor-sized

Fix t,h,h',Delta, and set

N=36a^2 Delta-C_t(h)+C_t(h').

If N != 0, equation (18) has O(M^eta) integer pairs (X,X'): each solution comes from an ordered signed factorization uv=N, followed by

X=(u+v)/2, X'=(v-u)/2.

For fixed h, equation (15) determines q from X in at most one integer way, and similarly for q'. A fixed (t,h,q)-cell has multiplicity O(M^eta), because it fixes R and the fixed (t,R)-fibre is divisor-sized.

Therefore

# {(r,r'): same t, fixed h,h', fixed R-R'=Delta, N != 0}
<< M^eta.   (19)

Equivalently, after removing the resonance below, if r_{t,h,h'}(Delta) is the resultant-difference profile between two fixed ordinary-defect rows, then

sum_Delta r_{t,h,h'}(Delta)^2
<< M^eta sum_Delta r_{t,h,h'}(Delta).   (20)

So the row-pair difference energy is near-minimal: each occupied row pair realizes, up to subpowers, as many distinct resultant differences as record pairs.

This is stronger than merely deleting small |R-R'|: it says repeated exact differences cannot accumulate inside a fixed pair of h-rows.

## 5. The unique failure is X'=+/-X, and its whole mass is fifth scale

The exceptional case N=0 in (18) is exactly

X^2=X'^2, i.e. X'=X or X'=-X.   (21)

Let nu_{t,X} count records with scalar t and transformed square defect X=3aq+2bh. The quantity X is the four-point defect of the quadratic polynomial

Q(u)=3a u^2+2b u.

The Wronskian of P and Q is nonzero because its quadratic leading coefficient is -18a^2. Therefore the coefficient-uniform two-phase sixth-moment theorem in notes/uniform-moment-defect-plane.md, followed by the trivial L-infinity factor n^2, gives

sum_{t,X} nu_{t,X}^2 << M^eta n^5.   (22)

For the opposite-sign resonance,

sum_X nu_{t,X} nu_{t,-X} <= sum_X nu_{t,X}^2

after Cauchy. Hence the entire same-scalar resonance (21), over all t,h,h', satisfies

# {(r,r'): same scalar t and X(r)^2=X(r')^2}
<< M^eta n^5.   (23)

Thus a genuine n^(5+delta) scalar excess may delete all square-resonant pairs before applying (19)-(20).

## 6. What this closes, and what remains

### Closed / refuted mechanisms

1. Large multiplicative energy of raw resultants: impossible at polynomial height; (4) is essentially minimal.
2. Large quotient energy / many repeated quotients: same conclusion by (6).
3. Low-dimensional multiplicative carrier: contradicted by the near maximal product/quotient expansion (8).
4. Repeated exact resultant differences inside a fixed pair of ordinary rows: after the fifth-scale square resonance is removed, (19)-(20) force near-injectivity.

### Surviving A03 obstruction

The unresolved additive energy is genuinely a four-row problem. In

36a^2 R = X^2 + C_t(h),

the row constants C_t(h) vary quartically with h. An additive quadruple across rows h1,h2,h3,h4 becomes

X1^2+X2^2-X3^2-X4^2
=
-C_t(h1)-C_t(h2)+C_t(h3)+C_t(h4).   (24)

For any fixed four rows, the sum-of-two-squares representation bound again gives a divisor-sized number of completions per first pair, but summing over all row quadruples currently loses the required power.

The next target is therefore not generic sum-product. It is one of:

- prove additive expansion for the quartic row graph {(h,C_t(h))} against the actual row weights;
- show that high four-row additive energy forces a bounded-degree relation among the h_i that is already paid by the fixed-score / resultant incidence machinery;
- combine (20) with the broad-h heavy-level lower bounds to obtain a graph-cycle contradiction.

That is the strongest surviving successor after the multiplicative and quotient branches are eliminated.
