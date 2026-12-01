# A03 checkpoint 10 — pointwise harmonic-row subpower bound is false

## CLAIM

REFUTED: the convenient sufficient target

H_p(t)=sum_{g:C_g(t)>0} 1/N_g << M^eta

is false even at

p ~ n^2, M ~ n^2,

with globally injective root scores, locally generic first-prime secants, and
injective exact (t,j,j') cells.

There are infinitely many examples with

H_p(t) >> n^(1/4).

## MECHANISM

Use the full Choudhry identity with positive P,Q satisfying

p=P^2-PQ+Q^2

for a prime p=1 mod 3. Then the common exact level is

t=P^3+Q^3=(P+Q)p.

The parameterized blocks have

j=(P+Q)(r+1), j'=(P+Q)r,

so exact gap pairs are injective, while

h_-=P+Q

is fixed.

Use only B ~ p^(1/4) short parameters. A bounded-degree conflict hypergraph
has O(B) two-vertex conflicts and O(B^2) three-vertex conflicts. Random
sampling plus deletion leaves

k >> B^(1/2) >> p^(1/8)

parameters for which every target row has N_g<=12.

Then fill the input to n ~ sqrt(p) using cube-score residues chosen from an
independent set for the target difference graph. The filler creates no new
chord in any target row, while all root cube scores remain distinct. All
roots stay at height O(p).

Thus

H_p(t) >= k/12 >> p^(1/8) ~ n^(1/4).

## IMPACT

This obstruction still has one concentrated invariant:

h_-=P+Q

is constant. Hence it does not model main's broad-h heavy branch.

The correct successor is therefore sharper:

any useful harmonic-row saving must use broad ordinary-defect dispersion,
quantitative shared-root/common-neighbor reuse, or the signed cross-row
phase. Row Sidonicity + exact gap-pair cleaning + critical height are not
enough.

Do not continue trying to prove pointwise H_p(t)<<n^o(1) from row-local
information.

## FILES

- notes/a03-critical-harmonic-row-obstruction.md
- experiments/a03_critical_harmonic_row_obstruction.py
- this checkpoint

Finite regression:

p=10009, P=48, Q=115, r=2,...,14.

After 80 deterministic filler roots:

n=132, M=72800, H_p(t)=71/12.
