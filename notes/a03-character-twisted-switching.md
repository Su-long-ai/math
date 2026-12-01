# A03 — multiplicative-character switching factorization and the bare-Kloosterman barrier

This note combines the A03 two-potential centered label with A01's exact
shared-weight switching factorization.

The result is an exact multiplicative-character factorization of the
assigned-prime centered residue problem.  It also explains why a generic
Kloosterman estimate applied only to the residue pair (A,B) cannot close the
fixed-ratio branch: the known modular feature fibres are exactly large enough
to erase the square-root spectral gain.

Throughout fix one genuine first prime p and one exact scalar level t in the
surviving A01/A02 same-(p,t) reservoir.  A02 has already deleted the
fifth-scale branches on which

p | Delta_sw xi zeta W_square.

Thus every collision considered below has nonzero switching frequency and
nonzero centered factors modulo p.

## 1. Two physical pair potentials

For a pair vertex U=(x,w), define

T(U)=P(x)+P(w),

A(U)=phi(x)+phi(w),

phi(u)=3a u^2+2b u.

For an inner pair V=(y,z), use the same potential and write B(V) for its
value.

A four-root edge e=(U,V) has scalar level

t=T(U)-T(V).

For two diagonal edges e_0=(U_0,V_0), e_1=(U_1,V_1) on the same exact
level, put

tau
=
T(U_1)-T(U_0)
=
T(V_1)-T(V_0),

xi=A(U_1)-A(U_0),

zeta=B(V_1)-B(V_0).

A03 checkpoint 6 gives exactly

W_square=-xi zeta.                                           (1)

## 2. The true complex collision weight factors on the same two chords

Write

B_U(alpha)=u_x u_w e(alpha T(U))

for an outer pair vertex, and analogously for V.  The genuine edge monomial
is

E_{U,V}=B_U conjugate(B_V).

A01's latest shared-weight switching theorem gives

E_{U_0,V_0} conjugate(E_{U_1,V_1})
=
[B_{U_0} conjugate(B_{U_1})]
[B_{V_1} conjugate(B_{V_0})].                               (2)

The first factor has exact frequency -tau and the second +tau.

Thus the physical complex weight and the centered A03 label are supported on
exactly the same outer/inner switching chords.

## 3. Exact multiplicative-character factorization

Let chi be any multiplicative character of F_p^*, extended by zero at zero.
On the surviving branch xi,zeta are units, so from (1)

chi(W_square)
=
chi(-1) chi(xi) chi(zeta).                                  (3)

Multiplying (2) by (3),

boxed:

E_{00} conjugate(E_{11}) chi(W_square)

=
chi(-1)
[B_{U_0} conjugate(B_{U_1}) chi(A(U_1)-A(U_0))]
[B_{V_1} conjugate(B_{V_0}) chi(B(V_1)-B(V_0))].             (4)

This is an exact identity with the true complex root weights and exact
Fourier phases.  No absolute values or artificial independent pair choices
have been introduced.

The two brackets in (4) have opposite exact frequencies -tau and +tau.

## 4. Row-normalized collision form

Let lambda_e be the exact positive conditional base weight inherited from
the first-prime walk.  For the fixed cell (p,t), define the chi-twisted
collision form

C_{p,t}(chi)
=
sum_{e_0,e_1 in E_{p,t}}
lambda_{e_0} lambda_{e_1}
E_{e_0} conjugate(E_{e_1})
chi(W_square(e_0,e_1)),                                     (5)

with the already-paid zero-factor pairs omitted.

Then (4) gives

C_{p,t}(chi)
=
chi(-1)
sum_{e_0,e_1}
lambda_{e_0} lambda_{e_1}
O_chord(e_0,e_1;chi)
I_chord(e_0,e_1;chi),                                       (6)

where

O_chord
=
B_{U_0} conjugate(B_{U_1})
chi(A(U_1)-A(U_0)),

I_chord
=
B_{V_1} conjugate(B_{V_0})
chi(B(V_1)-B(V_0)).                                         (7)

This is the precise assigned-prime nonzero multiplicative correlation that
remains in A03.

The only nonfactorized object in (6) is

lambda_{e_0}lambda_{e_1}.

It couples the two switching chords because the original diagonal edges were
created by the row-normalized first-prime conditional walk.

Thus A01's remaining conditional-weight coupling and A03's remaining
assigned-prime W correlation are literally the same operator problem after
the multiplicative transform.

## 5. Residue inversion

For w in F_p^*, multiplicative Fourier inversion gives

1_{W_square=w}
=
1/(p-1)
sum_{chi}
chi(W_square) conjugate(chi(w)).                             (8)

Therefore every nonzero centered-residue coefficient is a character average
of the forms (5).

The principal character is the untwisted positive/signed collision form.
All nonuniform concentration of W_square modulo the actual assigned prime is
contained in the nonprincipal C_{p,t}(chi).

So the exact next analytic target can be stated without ambiguity:

prove cancellation for C_{p,t}(chi), uniformly or on average over the
genuine first-prime band, for every nonprincipal chi.         (9)

## 6. Why the bare hyperbola/Kloosterman graph is insufficient

One may try to forget tau, the first-prime row normalization, and the
determinant labels, retaining only the residue point

(A(U), B(V)) in F_p^2.

For a nonzero residue w, the relation

-(A_1-A_0)(B_1-B_0)=w                                      (10)

is the usual finite-field hyperbola Cayley graph.  On the full F_p^2 point
space its nontrivial eigenvalues are classical Kloosterman sums and have size
at most 2 sqrt(p).

However the actual record-to-(A,B) residue map has nontrivial fibres.

A02's feature-bucket lemma gives, for fixed (p,t) and one prescribed
quadratic pair-potential residue,

# {colored records with A(U)=a_0 mod p}
<< M^eta n.                                                  (11)

The same holds for B, and hence a fixed (A,B) residue bucket can still have
M^eta n records.

Lifting a graph with nontrivial spectral radius O(sqrt(p)) through a map
whose fibres have size d multiplies the operator norm by at most d.
With d=M^eta n and the true first-prime scale

p=n^(2-o(1)),

the lifted nontrivial norm is only bounded by

M^eta n sqrt(p)
=
n^(2+o(1))
=
p n^(o(1)).                                                  (12)

This is the degree scale.  The square-root Kloosterman saving has been
exactly consumed by the allowed modular feature multiplicity.

Therefore a generic spectral estimate for (10), with no exact switching
frequency or row data, gives no power saving on the present sparse colored
family.

This is not a technical weakness of the Kloosterman bound.  It is a genuine
normalization mismatch.

## 7. What checkpoint 8 contributes

Checkpoint 8 proves a much stronger exact-integer statement after the
switching frequency is retained:

for tau!=0 and xi!=0,

A(tau,xi)
=
# {(U_0,U_1):
     T(U_1)-T(U_0)=tau,
     A(U_1)-A(U_0)=xi}
<< M^eta n.                                                  (13)

Combined with the global fixed-xi mass M^eta n^2, this improved the same-level
fixed exact W fibre from n^4 to n^3.

Thus the missing modular estimate should not discard tau before applying the
character transform.  The correct kernel is the character-twisted
fixed-translation chord operator

K_{p,tau,chi}(U_0,U_1)
=
1_{T(U_1)-T(U_0)=tau}
chi(A(U_1)-A(U_0)),                                         (14)

and its inner analogue.

A power-saving norm for (14) on the row-normalized physical coefficients,
or an averaged version over the actual first primes and nonzero tau, would
feed directly into (6).

## 8. Interface with A01 determinant flatness

A01 additionally proves constant fibres for the genuine first-chord code

(g, Omega, D_sec)

and positive row energy

sum_{g,Omega,D_sec} W_g(Omega,D_sec)^2
<= 24 p/n^4.                                                 (15)

At p~n^2 this is n^(-2+o(1)), substantially flatter than the bare
(A,B)-residue buckets.

Hence the most plausible route is not to improve the classical
Kloosterman bound.  It is to transfer the fixed-translation character kernel
(14) to the row-normalized determinant coordinates before taking absolute
values.

Any such transfer gets to combine:

- exact opposite switching frequencies from (4);
- nonzero multiplicative character factors from (3);
- third-scale exact centered fibres from checkpoint 8;
- constant (g,Omega,D_sec) fibres and n^(-2+o(1)) row energy from A01.

## 9. Strongest surviving statement

A03 has now reduced assigned-prime centered concentration to one explicit
operator estimate.

A sufficient form is a bound of the schematic size

sum_{p in first band}
sum_{chi nonprincipal}
|C_p(chi)|^2

with a full power saving over the corresponding positive collision mass,
where C_p(chi) is assembled from (5) across the retained heavy exact levels.

A theorem depending only on the residue set {(A,B)} cannot provide this
saving because of (12).  The switching-frequency and/or determinant-row
coordinates are mathematically necessary at the current exponent scale.
