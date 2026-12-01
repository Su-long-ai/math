# A08: synchronous affine levels are uniquely the taxicab level

Status: **PROVED exact classification for the explicit critical affine model.**

Keep the A08.17 root-role functions
[
X_i(r)=pA_i+r v_i,
]
with
[
v=(289,78,2809,2808).
]

Consider any ordered four-role pattern
[
X_i(r)^3-X_j(r)^3-X_k(r)^3+X_ell(r)^3.
]

## 1. Constant level forces an equal pair-sum of direction cubes

If this polynomial is constant in (r), its cubic coefficient must vanish:
[
v_i^3+v_ell^3=v_j^3+v_k^3.
]

Among the four direction values, the unordered pair-sums of cubes have
exactly one nontrivial collision:
[
oxed{
289^3+2808^3=78^3+2809^3.
}
]
Every other equal pair-sum is the tautological equality of the same unordered
pair.

Therefore every synchronous constant-level pattern is of one of two kinds.

1. **Trivial cancellation:** the positive and negative role multisets agree.
   Then the whole four-cube expression is identically zero.

2. **Taxicab partition:** one side is ({289,2808}) and the other is
   ({78,2809}), up to swapping the two entries on either side and
   reversing the sign pattern.

The polar equations for the base point (A_0) make every taxicab partition
constant, with value exactly
[
pm p^3C_0.
]

There are eight ordered nonzero patterns: two permutations on each side and
the global sign reversal.

Hence
[
oxed{
	ext{the explicit affine root-role system has only one nonzero synchronous
fixed level, up to sign.}
}
]

## 2. Relation to the zero-mode audit

At (p=10007), the complete physical row audit has
[
381662
]
nonzero exact carry values.  Only the two carries
[
pm p^3C_0
]
have row support at least (16); each has support (350).
Every other exact carry has row support at most (8).

The theorem above explains the only obvious linear-support mechanism:
synchronous use of the parameter can produce only the designed taxicab
level.

The bounded support of every other carry is currently a finite observation,
not an asymptotic theorem.  Still, it rules out the simplest way of stacking
many affine synchronous levels to make the zero mode large.

## 3. Consequence

A bad zero-mode model cannot be obtained by taking the same critical affine
line and merely changing the role pairing at each parameter.  To create many
simultaneously heavy exact carries, one needs a genuinely asynchronous /
multi-parameter mechanism, or a different physical root architecture.

This is consistent with the A01/A09 conclusion that the final obstruction is
multirow and global rather than another local fixed-level identity.

Regression:
`experiments/a08_affine_synchronous_level_classification.py`.
