# A02 checkpoint — first prime lives only in the reduced primitive determinant

## CLAIM — PROVED

On a fixed nonzero depressed cubic level
\[
\tau=sa-rb,
\]
let \(p=M^{1-o(1)}\) be the genuine first prime with \(p\mid\tau\).

The following sectors are only \(M^\eta n\):

- \(p\mid s\);
- \(p\mid r\);
- after \(p\nmid sr\), the sector \(p\mid a\) or \(p\mid b\).

Indeed \(p\mid s\) or \(p\mid r\) leaves only \(M/p=M^{o(1)}\) exact
same-sign sums.  If \(p\nmid sr\), then
\[
sa\equiv rb\pmod p
\]
gives
\[
p\mid a\iff p\mid b.
\]
For each fixed outer endpoint, the congruence
\[
x^2-xw+w^2+\kappa\equiv0\pmod p
\]
has at most two partner residues, so the double-cofactor-zero branch has only
\(O(nM^\eta)\) records after exact inner-score completion.

Hence any superlinear bad level may assume
\[
\boxed{p\nmid s r a b.}
\]

In A07's primitive normal form
\[
s=gs_0,\ r=gr_0,\ a=ha_0,\ b=hb_0,
\]
\[
s_0a_0-r_0b_0=\tau/(gh),
\]
this implies \(p\nmid gh\).  Therefore
\[
\boxed{
p\mid s_0a_0-r_0b_0,
\qquad
p\nmid s_0r_0a_0b_0.
}
\]

So the genuine first prime is forced entirely into the **reduced primitive
determinant**.  The surviving matrix has nonzero integer determinant, rank
one mod \(p\), and all four entries are \(p\)-units.

## IMPACT

The superlinear first-prime residual is now a transverse
congruence-restricted determinant problem, not a pair-sum/cofactor/conductor
divisibility branch.

## FILES

- \`notes/a02-first-prime-reduced-determinant.md\`
- \`experiments/a02_first_prime_reduced_determinant.py\`

## NEXT

Exploit the rank-one-mod-\(p\) primitive matrix together with the physical
quadratic-norm constraints on \((s,a)\) and \((r,b)\).  Do not revisit
first-prime factor-allocation branches.
