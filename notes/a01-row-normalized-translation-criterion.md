# A01 — row-normalized translation criterion for closing a fixed-ratio band

Status: **PROVED reduction / OPEN arithmetic row-count theorem.**

This note uses the exact positive normalization in
`one-prime-ell2-heavy-mass-inverse.md`.  It does not replace it by an
unnormalized congruence count.

Fix one good first prime (p), after the role split and the deletion making
(P(A_p)mod p) injective.  The first records are genuine ordered pairs
(i=(x,y)) with exact score
[
s_i=P(x)-P(y)
e0.
]
Each has positive base weight (1/n^2).  For a nonzero residue
(ginmathbf F_p^	imes), write
[
mathcal R_g={i:s_iequiv gpmod p},qquad N_g=|mathcal R_g|.
]
Injectivity of (P(A_p)mod p) gives the elementary but useful bound
[
oxed{N_gle n.}	ag{1}
]
Indeed, for each first endpoint (x), the residue of (P(y)) is uniquely
determined by (P(x)-g), hence there is at most one (y).

The conditional walk assigns to an ordered pair
(i,kinmathcal R_g), with unequal exact scores, positive base weight
[
oxed{rac1{n^2N_g}.}	ag{2}
]

## 1. Active rows for one exact translation

For nonzero (tin pmathbb Z), let
[
C_g(t)
=
#{(i,k)inmathcal R_g^2:s_i-s_k=t},
]
after any additional admissible deletion one wishes to retain.  Define
[
mathcal G_p(t)={g:C_g(t)>0},qquad
R_p(t)=|mathcal G_p(t)|.
	ag{3}
]
Let (Dll M^eta) be the usual maximum multiplicity of a nonzero exact
binary score.  For every row,
[
oxed{C_g(t)le DN_g.}	ag{4}
]
For each first pair (i), the required partner score (s_i-t) has at
most (D) actual pair representations.

Therefore the positive base mass of the conditional walk at exact
frequency (t) satisfies
[
W_p(t)
=
rac1{n^2}sum_grac{C_g(t)}{N_g}
le
oxed{rac{D,R_p(t)}{n^2}.}
	ag{5}
]

This keeps the row normalization.  Replacing (1/N_g) by (1) would
throw away precisely the structure needed here.

## 2. Per-prime Parseval bound

Let (V_p(alpha)) be the corresponding signed conditional polynomial.
Its complex coefficient at (t) has absolute value at most (W_p(t)),
and the total positive base mass is at most one.  Hence
[
egin{aligned}
|V_p|_2^2
&le sum_t W_p(t)^2\
&le left(max_{t
e0}W_p(t)ight)sum_tW_p(t)\
&le
oxed{
rac{D}{n^2}max_{t
e0}R_p(t).
}
end{aligned}
	ag{6}
]

Thus the exact missing quantity is a **row count**, not the raw number of
four-root solutions on a level.

## 3. A sufficient row theorem closes every fixed-ratio band

Suppose that, uniformly for the good first primes in a fixed-ratio band,
[
oxed{
R_p(t)ll M^eta n
quad	ext{for every nonzero }tin pmathbb Z.
}
	ag{RC}
]
This is strictly weaker than a pointwise theorem
(c_tll M^eta n): one row may contain many actual records, up to the
allowed row population.

For a fixed Fourier ratio (lambda>0), the one-prime construction has
[
N_{m pr}gg rac{n^2}{Dlog n}
]
good first primes and each (V_p) is bounded below by a positive
constant on the original band (E_lambda={|F|gelambda n}).
A nonzero exact frequency belongs to only (O(1)) first-prime supports,
because all those primes are polynomially large divisors of the same
integer.  Hence, for the prime average
[
overline V=N_{m pr}^{-1}sum_pV_p,
]
Parseval and (6) give
[
|overline V|_2^2
ll
rac{1}{N_{m pr}^2}
sum_p|V_p|_2^2
ll
M^etarac{D^2nlog n}{n^4}
=
M^eta n^{-3}.
	ag{7}
]
Since (|overline V|gg_lambda1) on (E_lambda),
[
oxed{|E_lambda|ll_{lambda,P,eta}M^eta n^{-3}.}	ag{8}
]
Multiplying by ((2lambda n)^8), every fixed-ratio dyadic band then
contributes
[
oxed{O_{lambda,P,eta}(M^eta n^5)}
	ag{9}
]
to the eighth moment.

So (RC) would solve the fixed-ratio high branch directly, without a
generic sharp fixed-level theorem.

## 4. Why (RC) is genuinely weaker than (c_tll n^{1+o(1)})

For a fixed active row (g), (1) and (4) permit as many as
(DN_gle Dn) actual four-root records of translation (t).  Thus
[
c_t
=
sum_g C_g(t)
]
could in principle be much larger than (n) even if only (O(n)) rows
are active.

The target is therefore not A07's pointwise fixed-level linearity.  It is
a projection theorem saying that a single exact translation cannot
occupy too many *different first-prime score residues*.

## 5. A naive refinement by the exact gap is not legitimate

One might try to condition the first walk simultaneously on the score
residue (g) and the exact pair gap (j=x-y).  For fixed ((g,j)), the
pair-score equation has only (O_P(1)) roots, which looks attractive.
But the conditional-walk zero-frequency subtraction then occurs once per
nonempty ((g,j)) cell.  There can be order (n^2) such cells, and the
total diagonal loss is of constant size rather than (o(1)), exactly
the scale of the fixed-ratio signal.

Hence the gap label must be exploited **after** the true row
normalization, not inserted as an extra positive conditioning at the
first step.  This is a concrete obstruction to the most obvious
large-sieve implementation.

## 6. Current target

Prove (RC), refute it by an expanding parametric family, or prove a
weaker weighted replacement sufficient in (6), for example
[
sup_tsum_{g:C_g(t)>0}rac{C_g(t)}{DN_g}
ll M^eta n.
]
The recent determinant and pair-gap theorems provide extra hypotheses
available on the actual high branch:

- (Delta
otequiv0pmod p);
- subpower multiplicity in exact ((t,j,j'));
- subpower multiplicity in exact ((t,Delta));
- the first prime lies in (t/gcd(t,Delta));
- broad support in both (j-j') and (j+j').

Any proof of the row theorem should use these before taking absolute
values.
