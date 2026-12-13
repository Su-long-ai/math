# Exact cubic fibres at fixed order for sparse-dependency Boolean digit decoders

**Theorem on a parameterized class, not on arbitrary sparse integers.**
Let \(N=2^r\to\infty\) and let \(U\subset\{0,1\}^r\) have size
\(N^{1-o(1)}\). Consider the integer decoder
\[
              x(u)=c+\sum_{j} f_j(u|_{S_j}) ,
\]
where the genuine target \(x(u)\) takes true distinct integer
values of absolute value at most \(N^C\) on \(U\), for a fixed \(C\).
The gates may have **arbitrary real magnitudes**, and the displayed
representation may even hold only up to a uniform additive error
of size \(N^{o(1)}\) on \(U\); no bound is assumed on artificial
readouts outside \(U\). Constant gates can be dropped. Write
\(b_j=|\operatorname{im} f_j|\ge2\) for the nonconstant gates.
Assume, for a fixed \(L_*\),
\[
                    \sum_j |S_j|\log_2 b_j\le L_*r .                 \tag{1}
\]
For every fixed \(\epsilon>0\), some **fixed** integer \(k\), uniform
in the decoder and the retained \(U\) at these fixed parameters,
satisfies
\[
 \left|\left\{\sum_{\nu=1}^k x_\nu^3-\sum_{\nu=1}^k y_\nu^3:
   x_\nu,y_\nu\in x(U),\
   \sum_\nu x_\nu=\sum_\nu y_\nu,\
   \sum_\nu x_\nu^2=\sum_\nu y_\nu^2\right\}\right|
                       \ge N^{3-\epsilon}                            \tag{2}
\]
eventually. Repetitions of true roots are allowed. In particular this
covers Boolean digit encoders with bounded output alphabets and
total gate dependency \(O(r)\), even if gate arity and the number
of logical levels grow. The stronger range condition in (1) is
only needed when some gate alphabets grow; a radix weight can be
included in its integer readout without changing \(b_j\).
One can pass from (2) to one positive fibre, with an arbitrarily
small extra exponent loss and a larger fixed fold, by
[the two growth budgets in the vertical list argument](https://github.com/Su-long-ai/math/blob/ca4a43a755e3f5d44f0b53d85f41bf47d7687d81/checkpoints/original-full-digit-vertical-pairs.md#5-transfer-to-positive-fibres-and-to-the-scalar-spectrum).
This note gives no fixed-order guarantee for an unrestricted lookup
table with arbitrary input dependence.

To reduce the approximate real-gate version to the exact integer
one, floor each gate and the common constant. The number of gates
is \(O_{L_*}(r)\); hence the difference between the true readout
and this integer decoder ranges over at most \(N^{o(1)}\) integers
on \(U\). Fix one such value and include it in the common integer
constant. The retained genuine set still has full exponent, and
flooring can only shrink the gate alphabets. We work with this
exact integer decoder below. A constant translation of all true
values never affects a balanced defect.

## 1. The bounded-interaction library

First suppose the graph on the \(r\) inputs that joins two inputs
when they occur together in a gate has maximum degree \(\Delta\),
fixed. For an input \(i\), let \(B_1[i]\) and \(B_2[i]\) be its
closed radius-one and radius-two balls. Flipping \(u_i\) from zero
to one changes the true output by an integer \(d_{i,\sigma}\),
determined by the assignment \(\sigma\) on \(B_1[i]\setminus\{i\}\).
These \(\le 2^\Delta r\) indexed integers, with repeats kept, form
the library \(\mathcal L\). They may be arbitrarily large; the
entropy comparison depends only on their labelled counts.
For a fixed order of the raw bits, telescoping from the all-zero
word gives
\[
              x(u)-x(0)=\sum_{a\in\mathcal L} b_a(u)d_a,\qquad
                                      b_a(u)\in\{0,1\}.              \tag{3}
\]
There is one selected increment for each bit set to one, with
its actual background at that step. This applies to all inputs.

Here is an entropy lower bound for a library comparison law.
Take \(B_0=2^b-1\) large and fixed, and let
\(S=\sum_a T_a d_a\), where the \(T_a\)'s are independent
uniform integers in \([0,B_0]\). If \(u\) is uniform on \(U\),
the coefficient law of \(T+b(u)\) has divergence exactly
\(|\mathcal L|\log((B_0+2)/(B_0+1))\) from uniform on
\([0,B_0+1]^{\mathcal L}\). Push forward by the actual label
sum. Averaging the resulting divergence upper bounds the
mutual information between \(u\) and \(S+x(u)-x(0)\), by the
chain rule for relative entropy. Its conditional entropy
given \(u\) is \(H(S)\), and its entropy is at least \(H(x(u))\)
by independence. Hence
\[
                         H(S)\ge\log|U|-O_\Delta(r/B_0).               \tag{4}
\]
No near-uniform sampling of the codebook after selecting a
single increment per axis is asserted. This comparison is why
a mere raw support bound for the whole library is not used.

## 2. Radius-two selection and smoothing

Set \(J=2^\Delta\) and \(a_i=J/2^{|B_1[i]\setminus\{i\}|}\).
For a fixed large bank length \(L\) and an axis set \(E\), let
\(\mu_E\) be the law of
\(\sum_{i\in E,\sigma} d_{i,\sigma}\operatorname{Bin}(La_i,1/2)\)
with independent binomials. In this proof entropies and
relative entropy use natural logarithms. Given an ambient set
\(R\), take \(E(R)=\{i:B_2[i]\subset R\}\) and write
\(F(R)=H(\mu_{E(R)})\). It is increasing under inclusion
and we need an entropy upper bound whose leading constant does
not depend on the fixed bank length \(L\).
For any deterministic \(R\), use one group of the slot construction
in §3 with \(\ell=1\), and fill its complement by a common independent
uniform background. The difference sum of its bounded number \(t\)
of slot pairs has law \(Z-Z'\), \(Z,Z'\sim\mu_{E(R)}\) independent.
Every word in this roster is marginally uniform on the whole cube.
By the repair lemma in the first paragraph of §4, with probability
\(1-o(1)\) each has a genuine word at distance \(o(r)\). For each
repaired word its numerical correction comes from the fixed menu
of at most \(N^{o(1)}\) labelled increments sums, as proved in §4,
independently of their magnitudes. Thus on this event \(Z-Z'\)
is a sum of a true integer in \([-2tN^C,2tN^C]\) and an element of
a menu of at most \(N^{o(1)}\) corrections. Its complete support
has at most \(N^{2t}\) elements because it is a sum of \(2t\)
actual decoder values at words in the Boolean cube. Conditioning
only for this entropy **upper** bound on the good-event indicator,
\[
         H(\mu_{E(R)})\le H(Z-Z')\le C\log N+o(\log N).
\]
The small error is uniform over \(R\) at each fixed \(L,\Delta\),
since all the per-word repair probabilities and inner roster
bounds are uniform. Here \(C\) can harmlessly be increased by one,
so the coefficient implicit in \(F(R)\ll_C\log N\) really is
independent of the bank length. This is where the height of the
genuine readout, not of any gate or intermediate sum, is used.

For a label \((i,\sigma)\), define its increment at \(R\) as
the entropy gain on adding an independent
\(d_{i,\sigma}\operatorname{Bin}(La_i,1/2)\) to \(\mu_{E(R)}\).
This gain decreases on adding other independent noise
(the mutual information data-processing inequality).
Delete \(i\) from \(R\), then force \(B_2[i]\) into it.
Ordinarily there was no \(i\)-library contribution after
deletion; all of it is present after forcing. Thus the
label increment at \(R\) is at most
\[
                F((R\setminus\{i\})\cup B_2[i])-F(R\setminus\{i\}).
\]
For Bernoulli \(R=R_p\), \(1/8\le p\le1/4\), telescope
the latter forced additions. Each expected difference is
at most a constant depending on \(\Delta\) times the
corresponding unconditional expected discrete derivative
of \(F\): the conditioning fixes at most \(|B_2[i]|+1\)
coordinates, with probability bounded below. Each site
belongs to at most \(1+\Delta^2\) radius-two balls.
Summing over labels and integrating in \(p\) therefore
bounds the total expected increments by \(O_{\Delta,C}(r)\).
Here the sum of the expected discrete derivatives is precisely
\(d\mathbb E_p F(R_p)/dp\), by differentiating the product law.

For the three groups, choose a common such \(p\) and color
each input independently with probabilities \(p,p,p,1-3p\).
Write \(R_1,R_2,R_3\) for its first three classes and
\(E_j=E(R_j)\). The marginal argument just given shows that
there is one coloring on which each group's number of
labels with increment above \(K\) is \(O_{\Delta,C}(r/K)\).
First choose \(B_0\) to make (4)'s loss small. Then choose
fixed \(K\) so the bad label count times \(\log(B_0+1)\)
is at most an arbitrarily small prescribed multiple of
\(\log N\). Choose fixed \(L\) sufficiently large relative
to \(K,\Delta\). This order is legitimate because
\(F(R)\ll_C\log N\) at every fixed bank length.

We give the smoothing detail for each good label of each
group. Put \(Z\sim\mu_{E_j}\), \(V\sim\operatorname{Bin}(La_i,1/2)\)
independent, and \(d=d_{i,\sigma}\). For \(d=0\) no smoothing
is needed. Otherwise \(I(V;Z+Vd)\le K\); its conditional
entropy is at least \(H(V)-K\). The largest binomial atom
is \(O((La_i)^{-1/2})\), so for large fixed \(L\) this
conditional entropy is at least a third of
\(\log(LJ+1)\). Revealing the error indicator of a maximum
likelihood guess shows that its error probability is bounded
below by a positive absolute constant. At each observation
the sum of the nonmaximum posterior masses is at most the
sum of the pairwise minimum masses. Thus for some
\(1\le s\le LJ\) the overlap between \(\mu_{E_j}\) and its
translate by \(sd\) is bounded below by a positive constant
depending on \(L,\Delta\). More explicitly first sum over
all pairs of possible binomial values; replacing their
weighted minima by the corresponding unweighted minima
only increases this upper estimate for the error.

The common submeasure of two translates lets
\(\mu_{E_j}\) be written as a mixture with positive fixed
mass on a law \(\nu+ sd\,\operatorname{Bern}(1/2)\).
Indeed if \(\sigma(a)=\min(\mu(a),\mu(a+sd))\), the measure
\((\sigma+\tau_{sd}\sigma)/2\) lies below \(\mu\).
In a long fixed independent convolution, condition on
the mixture indicators and all other contributions. The
remaining binomial has typical size comparable to the
number of draws, and a unit shift costs \(O(1/\sqrt{\ell})\)
in total variation, by unimodality and the largest atom.
Thus with \(q=\operatorname{lcm}(1,\ldots,LJ)\), a fixed
sufficiently large \(\ell\) gives
\(\|\mu_{E_j}^{*\ell}-\tau_{q d}\mu_{E_j}^{*\ell}\|_{\rm TV}\le\rho\)
for all good labels, with any fixed prescribed \(\rho>0\).
The mixture count has its usual binomial lower tail and
\(q/s\) unit shifts cost at most \(q/s\) times the same bound.
This argument makes no assertion of uniformity for bad labels.

Write \(Z_j\sim\mu_{E_j}^{*\ell}\). Add an independent copy
of \(qS\) from (4) to \(Z_j\), label by label. For a good
label split its uniform \([0,B_0]\) coefficient into its
independent binary digits. A fair bit with shift \(tqd\)
costs at most \(t\rho\log2\) in entropy: the common
submeasure of the two shifts makes the bit invisible on
their overlap, and the cost on the rest is at most
\(\log2\). Total variation cannot increase after earlier
independent convolving. The sum of the \(t\)'s is \(B_0\).
Bad labels cost at most \(\log(B_0+1)\) each. Choose \(\rho\)
small compared to \(1/(2^\Delta B_0)\) with the desired error
margin. Since \(H(Z_j+qS)\ge H(qS)\), (4) proves, for
an arbitrarily small fixed \(a>0\) chosen in advance,
\[
                            H(Z_j)\ge(1-a)\log N.                     \tag{5}
\]
All selections so far are purely theoretical.

## 3. True slot realizations

The variable input region for group \(j\) is
\(W_j=\bigcup_{i\in E_j}B_1[i]\subset R_j\).
No gate can meet two varying regions \(W_j,W_{j'}\):
every site in \(W_j\) has all of its neighbours in \(R_j\)
by the radius-two condition. Once the remaining bits
are fixed, the actual decoder on the three varying regions
is therefore a constant plus three separate functions
\(\phi_j\) of the states in \(W_j\). This is stronger than
knowing only that two simultaneously changed centers
are nonadjacent. It is needed for the **outer** box.

Color centers within each \(E_j\) with at most a constant
number of colors so centers of the same color have disjoint
radius-one balls (color the ambient distance-two graph).
For each color and each of \(L\ell\) repetitions use \(J\)
slots. Independently for each center and repetition, randomly
permute the multiset of its neighbour patterns, each occurring
\(a_i\) times, into the \(J\) slots. In a fixed slot the
neighbour pattern at each center is uniform, and different
centers of this color have disjoint balls. For that slot
form a plus and a minus state on \(W_j\). They share the
prescribed neighbour values and common independent fair bits
at all remaining noncenter positions, and use independent
fair plus and minus bits at the centers. Every slot and sign
separately has the uniform distribution on \(W_j\).
Different slots need not be independent. Empty color
classes can be omitted (or given identical fair plus/minus
states).

Let \(A_j\) denote all the random choices for group \(j\)
and \(w_{j,t}^{\pm}(A_j)\) a slot's states. Its group step is
\[
            V_j(A_j)=\sum_t
             \big(\phi_j(w_{j,t}^+(A_j))-\phi_j(w_{j,t}^-(A_j))\big).
\]
The common outside bits in this expression do not affect any
of the increments, since the entire relevant neighbour
pattern is specified. Within a slot only mutually separated
centers change, with actual increments \(d_{i,\sigma}\).
Conditional on all permutations the independent center bits
show that \(V_j\) has exactly law \(Z_j-Z'_j\), with
\(Z_j'\) an independent copy. The three group parameters
are independently sampled. In particular \(H(V_j)\ge H(Z_j)\).

For each group, restrict its parameter law to that part where
its **unconditional** \(V_j\)-atom has mass at most
\(N^{-1+2a}\). This part has probability bounded below by a
positive constant depending on \(a,C\). Indeed its complement
contributes at most \((1-p)(1-2a)\log N\) to the entropy
and the part itself at most \(p(C_2\log N-\log p)\) for
a fixed \(C_2\) since the support is polynomially bounded in
**cardinality**: a step is a sum of a fixed number of artificial
decoder values, each ranging over at most \(N\) possibilities.
This argument does not use numerical height for artificial steps.
Then (5) implies \(p\gg_{a,C_2}1\).
After restriction the maximum atom is \(O_{a,C_2}(N^{-1+2a})\).
The three chosen cores are still independent. This step
does not presume that Shannon entropy survives every rare
conditioning.

## 4. Genuine outer boxes despite arbitrary thinning

Uniform input on the whole Boolean cube can be coupled with
uniform input on \(U\) at expected Hamming distance \(o(r)\).
For completeness, sample the bits successively, using a
maximal coupling between the next fair bit and the conditional
next bit of the uniform \(U\) word given its own past. The sum
of squared total variations is bounded, in expectation, by
half the relative entropy \(\log(N/|U|)=o(r)\), by the
entropy chain rule and binary Pinsker. Cauchy gives the
claimed expected distance. It follows by Markov that all
but an \(o(1)\) fraction of the whole cube have a nearest
\(U\) word within some \(o(r)\) Hamming radius. Choose one
nearest word deterministically at every such point.

Sample also one uniform background on the input bits outside
the three \(W_j\)'s. For each group parameter triple, combine
one slot state of either sign from each group with this same
background. This is a bounded roster of artificial inputs.
Before the core restrictions, *each member* of the roster
is marginally uniform on the whole Boolean cube; independence
within a roster is unnecessary. Thus for almost every full
sample each member has a nearest \(U\) word within the
indicated radius. The three core restrictions together have
probability at least a positive constant, so this remains
true for almost every sample after imposing them.

The numerical output change from such a repair is a sum of
\(\le o(r)\) labelled increments, one per changed input bit,
each signed and with one of at most \(2^\Delta\) contexts
by telescoping the changed bits. The number of possible
numeric corrections is at most
\(\sum_{t\le o(r)}\binom rt(2^{\Delta+1})^t=N^{o(1)}\).
There are only boundedly many roster members. Fix a single
background and a single complete numerical correction pattern
such that the group parameter triples with that pattern form
a set of measure \(\beta=N^{-o(1)}\) in the product of the
three core laws. The choice follows by first averaging the
good probability over backgrounds, then pigeonholing the
finite correction patterns. No fixed product subset inside
\(U\) is assumed.

Draw two parameters \(A_i^0,A_i^1\) independently from each
of the three core laws. Box Cauchy--Schwarz gives probability
at least \(\beta^8\) that **all eight** outer parameter
corners belong to the same correction pattern. This is the
usual box inequality for an indicator on a product
probability space; it does not require uniform measures.
For a fixed triple of slots and of inner signs, the true
repaired outputs on these eight corners form an ordinary
additive cube: each artificial output is the fixed background
constant plus the three independent group reads, and the
numerical repair for that slot and sign is the **same at
all eight outer corners**. Hence the signed first and
second moments cancel exactly, and the signed cubic difference
equals six times the product of the three slot step changes
from \(A_i^0\) to \(A_i^1\). Sum these true balanced words
over all triples of slots and all eight inner sign choices,
with each word's sign multiplied by the product of its
three inner signs. The result is a true bounded-fold word
with first and second differences zero and cubic difference
\[
                    6\prod_{i=1}^3\big(V_i(A_i^1)-V_i(A_i^0)\big).    \tag{6}
\]
This is the expansion of a product of three sums. It uses
**outer** box changes of the whole parameter, not the
inner plus/minus changes alone. With only centers separated
across groups the outer step would have an unaccounted
interaction; the radius-two selection was used above to
exclude it.

Independently of the box event the three differences in
(6) are independent and each has maximum atom
\(O_{a,C_2}(N^{-1+2a})\), by the core bound and convolution.
Thus tuples with a zero difference cost \(O(N^{-1+2a})\)
probability, negligible against \(\beta^8\).
On the good box event, each factor in (6) itself has polynomial
**numerical** height. To see this, fix slots, signs and parameters
in the other two groups. An outer change of one group's slot
value is the difference of two artificial outputs whose *numerical*
corrections coincide across the box for these fixed slots/signs.
It is therefore also the difference of their two genuine outputs,
of absolute value at most \(2N^C\). The factor is a bounded sum
of these inner signed differences. Thus (6) is a polynomial-height
integer on the good event, irrespective of its possible values on
bad boxes. Each fixed nonzero such value has only \(N^{o(1)}\)
possible triples of **integer** steps by the divisor bound.
The *unconditional* core product still bounds the probability of
any one such value by
\(N^{-3+6a+o(1)}\). Dividing the box probability by
this bound gives \(N^{3-6a-o(1)}\) different true values.
All roster sizes are fixed, so all words can be padded
by matching roots to the same fixed fold. Choose \(a\)
sufficiently small relative to \(\epsilon\).

## 5. From bounded total dependency to bounded interaction

This uses a subsequence contradiction only to establish
uniform existence of a fixed fold, not a fold depending
on the input. For each fixed gate size \(s\), take a
subsequence limit of its weighted incidence
\(\sum_{|S_j|=s} |S_j|\log_2 b_j/r\), which exists after
diagonalization and has total at most \(L_*\).
For an arbitrarily small fixed \(\tau>0\), choose a fixed
\(D\) so the tail of these limits above \(D\) is at most
\(\tau\). Then choose \(D_r\to\infty\) slowly enough that the
actual incidence from \(D<|S_j|\le D_r\) is \(\le 2\tau r\).
Fix **every input touched by these middle gates**. Also fix
all inputs read by more than \(L_*/\tau\) of the small
gates, another \(\le\tau r\) bits by (1).
Choose the fixed bits to preserve the original density
by averaging. This step keeps density, rather than
claiming that fixing a polynomial number of possible gate
output patterns would preserve it.

The remaining very large gates have total log alphabet
\(\le L_*r/D_r=o(r)\) by (1). On the retained coordinates
freeze their joint output pattern by pigeonhole, losing
only \(2^{o(r)}\). Now the middle and very large gates
are all **actual constants** on the retained genuine set.
The remaining small gates alone give a decoder with
interaction degree at most \(D L_*/\tau\). Restore the frozen
constant on this genuine set; the readout there is still
integer, of polynomial height and injective. Adding back the
common constant cannot
change a cubic defect with both lower moments zero.
At least \((1-3\tau)r\) bits remain, and their retained
density is \(2^{-o(r)}\), hence full exponent relative to
the new cube too. Applying the bounded-degree-interaction
proof there gives (2), on taking \(\tau\) small relative
to the desired error.

If no uniform fixed order existed, one could choose a
sequence failing the desired bound at every progressively
larger fixed order, by nesting (padding). The limit
selection just performed on that sequence chooses a
single fixed \(D\) and so a single fixed interaction bound
and order on a subsequence, a contradiction. Thus the
sequence-dependent choice of cutoff in the proof does not
weaken the theorem's uniform existence assertion.

## 6. Bounded input alphabets

The Boolean hypothesis can be replaced by independent uniform
input coordinates with alphabet sizes between \(2\) and a fixed
\(B\), and \(N\) the product of those sizes. At a center \(i\)
use the local labels \((i,\sigma,a,b)\) for all neighbor states
\(\sigma\) and all ordered pairs of center alphabet values, with
integer increment equal to the difference of the two reads.
For (3) keep a fixed reference letter in the second slot. The
number of local labels per center is bounded in terms of \(B,\Delta\);
choose \(J\) a common multiple of their possible counts, so every
label appears the same number of times within that center's
permuted multiset in each repetition. Within a slot, fairly
swap the prescribed ordered pair into the plus/minus center
values. Each slot and sign is still marginally uniform on its
whole varying region. Given the permutations, the signed step
law is now \(2Z_j\), instead of \(Z_j-Z'_j\), because the fixed
mean \(\sum_{\sigma,a,b}d_{i,\sigma,a,b}\) cancels by swapping
\(a,b\). This changes neither the entropy upper bound (use
\(H(2Z_j)=H(Z_j)\)) nor the lower bound leading to the tail.
The remaining coupling uses ordinary finite-alphabet Pinsker
and Hamming distance; the repair menu has at most a different
constant number of labeled options for each corrected coordinate.
Fixing \(3\tau r\) coordinates loses at most \(3\tau r\log B\)
of the logarithmic ambient size, absorbed by taking \(\tau\) small.
All steps of the exact outer box and the divisor count are unchanged.

**Scope and provenance.** This is a theoretical record, using
the true-height and fixed-fold conventions of
[the projected vertical equivalence](https://github.com/Su-long-ai/math/blob/ca4a43a755e3f5d44f0b53d85f41bf47d7687d81/checkpoints/original-projected-high-vertical-equivalence.md).
No finite computation is claimed. A bounded-degree multilinear
polynomial with potentially densely many monomial interactions
need not satisfy (1), nor does an arbitrary binary code of fixed
rate. The present argument does not generate this sparse
encoder for an arbitrary near-extremal set.
