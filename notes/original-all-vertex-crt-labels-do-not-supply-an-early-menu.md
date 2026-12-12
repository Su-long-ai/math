# Unique raw CRT lifts do not alone give a source-early menu

**Obstruction to a label-only argument, not a counterexample to the
cubic eighth-moment problem.** The score function in this example
is not a cubic. All the numerical and combinatorial hypotheses
actually used by the
[guarded two-cycle and native-prime trace](https://github.com/Su-long-ai/math/blob/2cb12f4fb0cf60fcf93b9b0cda2ed27349f81492/checkpoints/original-true-cube-all-vertex-unique-lifts.md)
are retained, including pointwise binary divisor-size fibres.
The example even permits absolute CRT uniqueness, instead of
only uniqueness in a sparse alphabet, in one variant.

## 1. A sparse score model with sharp binary fibres

For large integer \(N\), retain each integer of \([1,N^2]\)
independently with probability \(1/N\), obtaining \(S\).
There are deterministic realizations, with \(n=|S|\asymp N\),
having all the following properties.

* For every \(u\), the number of ordered representations of \(u\)
  as a sum of two elements of \(S\) is \(O(\log N)\).
  For every nonzero \(u\), its oriented difference multiplicity
  is \(O(\log N)\). Indeed, in the whole interval each fixed
  sum consists of a matching and perhaps one diagonal; each
  positive difference consists of disjoint paths, split into
  two matchings. On each matching the edge-retention variables
  are independent with total expectation \(O(1)\). Chernoff and
  a union bound over \(O(N^2)\) integers give the assertions.
* For every prime \(p\in[N,2N]\) every residue contains at most
  \(O(\log N)\) of the scores. For each single residue the
  pre-thinning size is \(O(N)\); apply Chernoff and the
  polynomial union bound again.
* Its true scalar moments satisfy \(T_4(S)\le O(n^2\log N)\)
  and \(T_8(S)\asymp n^6\) up to logarithms. The lower bound is
  \(n^8/|4S|\gg n^6\) by exact convolution and Cauchy. The upper
  bound \(T_8\le n^4T_4\) is immediate. No finite-field score
  relation is being substituted for an integer equality.

In the first variant take the raw alphabet \(A=[n]\) and put the
scores on these roots by an arbitrary bijection \(A\to S\).
Use the raw labels \(\ell_q(x)=x\bmod q\).
Choose \(q\asymp n^{1/2+\eta}\) for any fixed \(0<\eta<1/2\).
For two distinct incident primes their product exceeds \(n\),
so two incident labels specify the point in the **whole**
raw interval uniquely. This is stronger than the trace's
within-alphabet guard. As in the trace, a pair of distinct
raw roots only collides at \(O(\log n)\) prime labels.

There is a separate variant in which the raw and score labels
are arithmetically compatible at **every** prime in the bank:
take \(A=N^2+S\), and assign score
\(\sigma(N^2+s)=2^j s\) with \(2^j\asymp N^4\).
Then \(A\) is on one physical shell, its raw additive energy
is \(\ll n^2\log N\), the score magnitude has cubic height, and
its score slopes across physical pairs have the cubic shell
size \(\asymp N^4\). At every odd prime \(q\),
\[
      q\mid(x-y)\quad\Longleftrightarrow\quad
                     q\mid(\sigma(x)-\sigma(y)).
\]
The pair multiplicity and modular occupancy statements are
unchanged. This variant uses within-alphabet CRT guards rather
than asserting uniqueness in the whole shell. It is still
affine as a function of the raw coordinate, not a true cubic.

## 2. The true trace already forces an almost linear menu

Apply the guarded cycle proof to either model; inspection of
its assumptions shows that the polynomial is used there only
for the height, binary multiplicity, and moment bounds that
we just supplied separately. Use a fixed \(\delta<1\) with
\(2\eta<\delta\); the \(d=0\) winner is \(H(0)=T_8\).
One may instead use a nonzero real \(d\) so small that
\(|d|\) times every score is \(o(1)\), making every relevant
physical phase \(1+o(1)\).
For a good native prime \(p\asymp n\) the trace supplies
\(n^{5-o(1)}\) distinct proper labelled-in-principle **integer**
octets, after forgetting the short prime certificate itself.
Indeed its clipped weighted lower is \(T_8/(L p)\) and each
unlabelled octet costs at most \(L=n^{o(1)}\).
The same applies if power-small per-root bad label pairs
are deleted by additional guards.

Fix the four source roots \(x_0,x_2,y_1,y_3\) of that trace
and just one of the four physically unknown target roots.
If it is \(x_1\) or \(y_0\), use the matched native \(t\)
reading to restrict the opposite target to \(O(\log N)\)
score representatives in its necessary residue. The exact
common integer lag then fixes the sum of the two remaining
target scores, which has only \(O(\log N)\) representations.

If the fixed target is \(x_3\) or \(y_2\), use instead
\(v-t\), the second chord score in each cycle. Its equality
modulo \(p\) follows from the exact equality of \(v\) and the
native equality of \(t\). It restricts the opposite target
to \(O(\log N)\) scores, and the complementary true pair is
again determined up to \(O(\log N)\) representations.
Thus, given a source quartet and **any one** fixed target
value, there are only \(n^{o(1)}\) possible entire target
quartets in this model for the fixed native prime.

Consequently a family of at most \(J\) possible values of
even one target per source covers at most \(n^{4+o(1)}J\)
of these octets. The same upper applies to a source-early
list of \(J\) approved short-prime pairs for one target:
each pair specifies at most one target by its CRT guard.
Taking a union over the four choices of target costs four.
To cover even a positive proportion of the supplied stock,
one needs \(J\ge n^{1-o(1)}\) somewhere; in particular no
subpower menu can follow just from the cycle trace, uniqueness,
native equalities, and these generic height and binary bounds.

This rules out paying the extra labels by combinatorial
unique-lift properties alone. A successful continuation
must exploit a genuinely nonaffine identity tying the raw
coordinate to the cubic score, or an additional property
which is not implied by the stated label data.
