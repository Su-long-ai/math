# C01 checkpoint 03 — restrict the genuine first-prime pool to kill the quarter-turn Gram exception

**Status: PROVED compatible prime-pool restriction + exceptional scaled-Gram cleanup.**  
The scalar eighth remains open. This removes the only positive-dimensional scaled-potential Gram branch not already diagonal/reflection.

## 1. The one-prime inverse is stable under a fixed positive-density prime subpool

The current first-prime inverse chooses primes in a fixed-ratio interval
\[
I=[cP_0,C P_0],
\qquad
P_0\asymp \lambda^4n^2/D
\]
with fixed \(0<c<C\), and uses only the following properties of that pool:

1. its cardinality is
   \[
   N_{\mathcal P}\gg P_0/\log P_0;
   \]
2. every nonzero integer of polynomial height has only \(O(1)\) prime divisors in the pool;
3. every \(p\) has the same size \(p\asymp P_0\);
4. deleting roots with \(P(x)\equiv P(y)\pmod p\) is summed over the chosen primes and then averaged by \(N_{\mathcal P}\);
5. after heavy deletion, the final Parseval average uses only bounded overlap of the nonzero spectra \(p\mathbf Z\).

All five remain valid after restricting to primes in any fixed reduced residue class modulo a fixed modulus.

In particular let
\[
\boxed{
\mathcal P^{(3)}
=
\{p\in I:p\equiv3\pmod4\},
}
\tag{1}
\]
after deleting the finitely many coefficient-bad primes.

By the prime number theorem in the fixed progression \(3\bmod4\),
\[
\boxed{
|\mathcal P^{(3)}|
\gg P_0/\log P_0.
}
\tag{2}
\]

Every summation over primes used to control:
- modular collisions of root scores;
- heavy-level discarded mass;
- repeated prime divisors of one exact nonzero level;
- spectral overlap in the final Parseval average,

only decreases when the pool is replaced by \(\mathcal P^{(3)}\). The only denominator that changes is the number of primes being averaged over, and (2) preserves its order of magnitude.

Therefore the proof of the one-prime \(\ell^2\) heavy-mass inverse goes through verbatim, with different absolute constants, with every genuine first-prime mark satisfying
\[
\boxed{p\equiv3\pmod4.}
\tag{3}
\]

This is a proof-level compatibility statement, not merely a heuristic density restriction.

### Pure-cube compatibility

Some pure-cube branches additionally choose primes
\[
p\equiv2\pmod3
\]
so that the cube map is a permutation.

Both requirements are simultaneously met by
\[
\boxed{
p\equiv11\pmod{12}.
}
\tag{4}
\]
The fixed progression \(11\bmod12\) again contains
\[
\gg P_0/\log P_0
\]
primes in a fixed-ratio interval. Hence the same restricted-pool argument remains available on the pure-cube branch.

## 2. Recall the scaled-potential Gram exceptional classification

A02's scaled-potential Gram theorem compares two chords in centered coordinates
\[
X=3ay+b,\qquad X+J=3a(y+j)+b
\]
and
\[
Y=3ay'+b,\qquad Y+K=3a(y'+k)+b.
\]

The scaled potential equations reduce to
\[
(X+J)^2=\lambda(Y+K)^2,
\qquad
Y^2=\lambda X^2.
\tag{5}
\]

For
\[
\lambda\ne\pm1
\]
the fibre has at most four points.

Positive-dimensional fibres can occur only for:
- \(\lambda=1,\ J^2=K^2\);
- \(\lambda=-1,\ J^2=-K^2\).

The second family is the quarter-turn exception.

## 3. The quarter-turn exception disappears on the restricted genuine first primes

For every prime in (3),
\[
-1
\]
is a nonsquare in \(\mathbf F_p\). Therefore for nonzero physical chord gaps
\[
J,K\ne0,
\]
the equation
\[
J^2=-K^2
\tag{6}
\]
has no solution.

Hence on the genuine first-prime pool \(\mathcal P^{(3)}\),
\[
\boxed{
\text{the positive-dimensional }\lambda=-1
\text{ scaled-Gram branch is empty.}
}
\tag{7}
\]

No counting theorem, incidence estimate, or cancellation argument is needed for this branch.

## 4. The two \(\lambda=1\) positive-dimensional branches are identity and centered reflection

For \(\lambda=1\), absorb the choice of square root into the signs in (5). The positive-dimensional solutions are exactly:

### 4.1 \(K=J\): identity

One obtains
\[
Y=X,\qquad Y+K=X+J.
\tag{8}
\]
Thus the two chords are identical modulo \(p\).

They have the same score row:
\[
H=G.
\]
In the C01 row-difference variable
\[
\delta=G-H,
\]
this is exactly
\[
\boxed{\delta=0.}
\tag{9}
\]

The live B09/C01 residual has \(\delta\ne0\), so this branch is diagonal and already outside the crossed sector.

### 4.2 \(K=-J\): centered reflection

The other branch is
\[
Y=-X,\qquad Y+K=-(X+J).
\tag{10}
\]

After the fixed affine depression, the cubic score is an odd polynomial plus a constant:
\[
F(Z)=Z^3+\kappa Z.
\]
The constant cancels in a chord difference. Therefore negating both centered endpoints reverses the row score:
\[
\boxed{H=-G.}
\tag{11}
\]

Consequently
\[
\delta=G-H=2G.
\tag{12}
\]
Since \(p>2\), one fixed nonzero \(\delta\) determines exactly one row pair:
\[
\boxed{
G=\delta/2,\qquad H=-\delta/2.
}
\tag{13}
\]

So the reflection exception cannot create many-row coherence at one crossed residue.

## 5. Reflection is automatically at the Sidon-scale energy threshold

Use C01 checkpoint 02 notation
\[
a_g(t)=C_g(t)/N_g,
\qquad
0\le a_g(t)\le D=M^{o(1)}.
\]

The \(\lambda=1\) reflection contribution to the fixed-\(\delta\) row correlation is bounded by
\[
D^{\rm refl}_{p,t}(\delta)
\le
a_{\delta/2}(t)a_{-\delta/2}(t).
\tag{14}
\]

Hence
\[
\begin{aligned}
\sum_{\delta\ne0}
|D^{\rm refl}_{p,t}(\delta)|^2
&\le
\sum_g a_g(t)^2a_{-g}(t)^2\\
&\le
D^4\,p.
\end{aligned}
\tag{15}
\]
At the first-prime scale
\[
p=n^{2+o(1)},
\]
so
\[
\boxed{
\sum_{\delta\ne0}
|D^{\rm refl}_{p,t}(\delta)|^2
\le n^{2+o(1)}.
}
\tag{16}
\]

This is exactly the sufficient C01 square-function threshold from checkpoint 02.

Thus both positive-dimensional \(\lambda=1\) branches are paid:
- identity by \(\delta=0\);
- reflection by the one-row-pair-per-\(\delta\) bound.

## 6. Optional direct classification of the quarter-turn map

For comparison, if one allows a prime with \(-1\) square and takes
\[
c^2=-1,
\]
the \(\lambda=-1\) positive-dimensional branch is exactly
\[
Y=cX,\qquad K=cJ,
\tag{17}
\]
so the whole centered chord is multiplied by \(c\).

For
\[
F(Z)=Z^3+\kappa Z,
\]
if the first row score is
\[
G=F(X+J)-F(X),
\]
then the rotated row score is
\[
\boxed{
H=-cG+2\kappa cJ.
}
\tag{18}
\]

When \(\kappa=0\) (pure cube),
\[
H=-cG,
\qquad
\delta=G-H=(1+c)G,
\]
and one fixed nonzero \(\delta\) again determines one row pair.

For general \(\kappa\ne0\), the extra gap term \(2\kappa cJ\) is the genuine quarter-turn obstruction. Restriction (3) removes it completely instead of counting it.

## 7. Consequence for the A01/A02 Gram geometry

After choosing the genuine first-prime pool (3):

- every \(\lambda\ne\pm1\) scaled potential Gram fibre has at most four physical root-pair solutions;
- every nonexceptional \(\lambda=\pm1\) fibre also has at most four;
- the \(\lambda=-1\) positive-dimensional branch is empty;
- the \(\lambda=1\) identity branch is \(\delta=0\);
- the \(\lambda=1\) reflection branch is already at the \(n^{2+o(1)}\) row-difference energy threshold.

Therefore
\[
\boxed{
\text{there is no remaining positive-dimensional scaled-Gram
exception in the live nonzero-\(\delta\) C01 sector.}
}
\tag{19}
\]

This removes a whole geometric source of a power loss.

## 8. What is still not proved

Equation (19) does **not** by itself close the global endpoint sum.

A02's own scaled-Gram checkpoint correctly notes that even bounded physical fibres must still be combined with:
- the genuine reciprocal row weights \(1/N_g\);
- B09's phase/lift direct sum;
- the outer \(n^{-4}\) normalization;
- the signed \(e_p(\gamma g)\) row phase before absolute values.

So the remaining C01 question is now purely aggregate:

> can the bounded-fibre generic scaled-Gram kernel be summed with the true row weights at the row-color \(L^4\) / B09 \(\delta\)-square-function scale?

But no separate quarter-turn, reflection, or identity geometry remains to be classified.

## 9. IMPACT / NEXT

**IMPACT.** A fixed positive-density congruence restriction on the actual first-prime pool eliminates the only hard positive-dimensional A02 scaled-Gram exception. This is compatible with the one-prime inverse and with the pure-cube permutation-prime requirement.

**NEXT.**
1. Rewrite the C01 row-color \(L^4\) expansion using only the restricted prime pool.
2. Insert A02's \(\le4\)-fibre generic scaled-Gram kernel before absolute values.
3. Keep B09 phase/lift/code coordinates as Hilbert direct sums.
4. Audit whether the remaining weighted generic kernel is Hilbert-Schmidt at \(n^{2+o(1)}\) in \(\delta\); if not, the failure can no longer come from an algebraic positive-dimensional Gram component.

No global STATUS/HANDOFF file is edited.
