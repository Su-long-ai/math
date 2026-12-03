# C01 successor — choose \(p\equiv11\pmod{12}\) to remove every nontrivial split slope

**Status: PROVED cleanup compatible with the genuine first-prime inverse.**  
This closes the finite split-slope lane left by main's
\`checkpoints/c01-direction-height-phase-spread-dichotomy.md\`
on the current generic switch cell.  The high-direction / phase-rich
branch remains open.

## 1. Prime-pool restriction

The one-prime heavy-mass inverse only uses, for primes in one fixed-ratio
interval \(I\) around the target first-prime scale,

1. \(\gg |I|/\log |I|\) usable primes;
2. bounded prime-divisor overlap for every nonzero polynomial-height
   exact score difference;
3. a common size \(p\asymp P_0\);
4. collision/heavy-level deletions summed over the chosen pool;
5. bounded overlap of the nonzero spectra \(p\mathbf Z\).

As already proved in C01's prime-pool checkpoint, these properties are
unchanged up to absolute constants after restricting to any fixed reduced
residue class modulo a fixed modulus.

Choose
\[
\boxed{
p\equiv11\pmod{12}.
}
\tag{1}
\]
By the prime number theorem in the fixed progression \(11\bmod12\), every
fixed-ratio interval at large scale still contains
\[
\gg P_0/\log P_0
\]
such primes.  Deleting the finitely many coefficient-bad primes changes
nothing asymptotically.

Thus every genuine first-prime mark may be taken from (1).

## 2. Consequences of \(p\equiv11\pmod{12}\)

Such a prime satisfies simultaneously
\[
p\equiv3\pmod4,
\qquad
p\equiv2\pmod3.
\tag{2}
\]

The first congruence makes \(-1\) a nonsquare, so the optional A02
quarter-turn positive-dimensional branch is absent.

More importantly for the latest C01 frontier,
\[
3\nmid p-1.
\]
Hence the cube map is an automorphism of
\(\mathbf F_p^\times\), and
\[
\boxed{
\alpha^3=1
\quad\Longrightarrow\quad
\alpha=1.
}
\tag{3}
\]

## 3. Apply this to the direction-height dichotomy

Main checkpoint 06 proves that the only fixed-slope failures of its
quadratic-in-\(r\) completion bound lie in
\[
\alpha^3=1.
\tag{4}
\]
The nontrivial cube-root slopes are possible only on the depressed
pure-cube component, but equation (3) removes them **for every cubic**
once the first-prime pool is restricted by (1).

The same checkpoint records that the standard generic B01/B03 switch
cell already removes
\[
\alpha=0,1.
\]
Therefore on that current generic cell
\[
\boxed{
\text{the split-slope exceptional lane is empty.}
}
\tag{5}
\]

No separate count for a nontrivial cube-root matching is needed.

If a later argument deliberately restores the \(\alpha=1\) symmetric
cell, it must still charge that cell separately; (5) is a statement about
the presently cleaned generic branch.

## 4. Updated C01 frontier

Combine (5) with main checkpoint 06.

For a dyadic small-row block
\[
GH<n^{1+o(1)},
\]
the low-canonical-height sector is already Schur-paid by
\[
D^{\rm low}_{G,H}(V;L)
\ll M^{o(1)}L^2/(GH),
\qquad L^2=GH.
\]

After the prime-pool restriction (1), every remaining generic atom may
therefore be assumed to satisfy
\[
\boxed{
H(\alpha_0),H(\alpha_1)>(GH)^{1/2-o(1)}
}
\tag{6}
\]
and the fixed-endpoint family is phase-rich through
\[
\alpha\mapsto\alpha-\alpha^{-1}
\]
with fibres at most two.

So the latest pointwise C01 obstruction has only one genuine branch:
\[
\boxed{
\text{high canonical direction / phase-rich.}
}
\tag{7}
\]

This does **not** turn phase cardinality into a saving by itself; the
A08.20 high-height matching remains a required negative control.

## 5. Impact / successor

**Impact.** The finite algebraic split-slope exception in the latest
C01 direction-height dichotomy can be removed at the first-prime
selection stage with no exponent cost.

**Successor.** Work only on the high-direction / phase-rich small-row
sector, keeping the phase before absolute values.  The most promising
interfaces are:
- C04's canonical two-label high-\(Q\) rectangles;
- A01's cofactor-chirp/conditional-edge operator;
- the corrected shared-frequency scaled-Gram pair-potential coordinates
  in \`notes/c01-shared-frequency-scaled-gram-repair.md\`.

No global STATUS/HANDOFF file is edited.
