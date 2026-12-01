# A03 — Hilbertization is free; the missing triple-prime input is scalar CRT phase control

Status: PROVED functional-analytic reduction.

Checkpoint 16 leaves a near-bijection between:

- ordered genuine first-prime triples pi=(p_0,p_1,p_2);
- exact achieved resultant-difference pairs d=(D_01,D_02).

It is tempting to ask for a special Hilbert-valued large sieve because the
resultant coordinate should be retained while summing in the prime
coordinate.

That is NOT a genuine extra theorem requirement.

Any scalar l2 operator inequality automatically tensorizes to Hilbert-space
coefficients with exactly the same norm.  Checkpoint 16 then transfers the
physical weights into that setting with only M^o(1) loss.

Thus the remaining missing input is scalar: one must identify and bound the
actual CRT phase/operator carried by the prime triples.

## 1. Tensorization lemma

Let I,J be finite sets and let

T=(T_{ji})_{j in J,i in I}

be a scalar matrix with

||T||_{l2(I)->l2(J)} <= C.                         (1)

Let H be any Hilbert space. For vectors v_i in H define

(T_H v)_j = sum_i T_{ji} v_i.

Then

boxed:
sum_j ||(T_H v)_j||_H^2
<=
C^2 sum_i ||v_i||_H^2.                            (2)

Proof: choose an orthonormal basis (e_k) of the finite-dimensional span of
all v_i, write

v_i=sum_k v_{i,k} e_k,

and apply the scalar inequality (1) separately to every coordinate k.
Summing k proves (2).

Equivalently,

||T tensor Id_H|| = ||T||.                         (3)

No positivity, finite dimension bound, or loss depending on dim(H) occurs.

## 2. Apply to the prime-triple/resultant near-bijection

On one generic rich fan, let Gamma be the physical common-neighbor set.

Checkpoint 16 gives the joint code

V -> (pi(V),d(V))

with

sum_{pi,d} |c_{pi,d}|^2
<= 6 sum_{V in Gamma}|c_V|^2                       (4)

for the pushforward of arbitrary complex physical coefficients.

Take

H=l2(D),

and for every prime triple pi let

v_pi=(c_{pi,d})_d in H.

Then

sum_pi ||v_pi||_H^2
<= 6 sum_V |c_V|^2.                                (5)

Therefore ANY scalar prime-triple operator T with norm C immediately gives

boxed:
sum_j
||
 sum_pi T_{j,pi} v_pi
||_{l2(D)}^2
<=
6 C^2 sum_V |c_V|^2.                              (6)

The achieved resultant coordinate is retained for free.

Conversely, if one starts from the resultant side and pushes into the
prime-triple side, checkpoint 16 costs only M^o(1), still no power of n.

## 3. Consequence for theorem search

Do NOT search for a bespoke Hilbert-valued analogue of a known scalar large
sieve merely because the physical coefficients carry a resultant index.

If a scalar theorem applies to the actual prime-triple kernel, its
Hilbert-valued extension is automatic by (2).

The real question is:

boxed:
what scalar phase/operator in pi=(p_0,p_1,p_2)
is actually present in the signed residual?                     (7)

The current CRT information is

T(V) = T(U_i) mod p_i, i=0,1,2.                    (8)

Thus each pi determines a CRT residue

a(pi) mod q(pi),  q(pi)=p_0p_1p_2,                 (9)

with

T(V)=a(pi) mod q(pi).

At critical height,

q(pi)=M^(3-o(1)),

while the exact pair score T(V) also has M^3-scale height. Hence one pi
has only M^o(1) possible exact pair-score lifts, as A01 proved.

But the current A01/A03 signed operator is still written in one-prime
row/character variables. No identity has yet converted its phase to a scalar
sampling family such as

e( m a(pi)/q(pi) )                                  (10)

or another explicit scalar kernel depending only on pi.

Without that attachment, invoking a scalar sparse-moduli theorem would still
be invalid.

## 4. BMS / classical large-sieve implication

A09 already adapted Baker--Munsch--Shparlinski's sparse-moduli large sieve
to arbitrary dyadic modulus sets.

If the signed residual can be rewritten in a scalar CRT sampling form over

q(pi)=p_0p_1p_2,

then:

1. the resultant coordinate may be kept as an l2-valued coefficient with no
   extra loss by (2);
2. checkpoint 16 guarantees the physical pushforward has only subpower
   fibre loss;
3. the only additional arithmetic input needed is the additive energy/local
   density of the scalar modulus/CRT-point set.

Thus the exact missing bridge is phase representation, not vector-valued
analysis.

## 5. Next target

Start from the A01 row-coupled character formula and one generic rich triple
fan. Derive, or refute, an exact transformation from the three edge
congruences (8) to a scalar CRT phase depending only on

(a(pi),q(pi)).

If such a phase exists, apply the scalar sparse-moduli machinery and tensor
with the resultant coordinate automatically.

If it does not, record the surviving dependence on the physical inner pair
V; that dependence is the exact kernel a new theorem must control.
