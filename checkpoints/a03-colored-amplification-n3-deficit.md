# A03 checkpoint 22 — colored amplification leaves exactly an n^3 outer-coordinate deficit

## CLAIM

PROVED.

At one common high-frequency point, after scaling genuine p-marked atoms by
n^2,

|F_p|>=n^(2-o(1))

for n^(2-o(1)) good first primes.

Hence

Q=sum_p|F_p|^2 >= n^(6-o(1)).

Writing f_p(V)=sum_U c_{p,UV}, two power-mean steps give the exact colored
shared-inner moment

M_col
=
sum_V (sum_p|f_p(V)|^2)^3
>=
n^(8-o(1)).

Checkpoint 21 gives, after summing active prime triples,

M_col <= n^(11+o(1))

with current pointwise information.

So the exact remaining deficit is n^(3+o(1)).

It comes from three independent outer choices:
for fixed (V,p_0,p_1,p_2), each congruence
T(U_i)=T(V) mod p_i leaves n^(1+o(1)) outer pairs.

## IMPACT

The inner/resultant side is exhausted.  The remaining saving must couple the
three outer coordinates.

After alpha integration the relevant exact system is

Delta_0+Delta_1+Delta_2=0,
p_i | Delta_i,

where Delta_i=T(U_i)-T(U_i').

This is the next arithmetic target.

## FILES

- notes/a03-colored-amplification-n3-deficit.md
- this checkpoint

## NEXT

Bound the integrated six-outer-pair system above and recover the three
one-anchor n factors on average in alpha.
