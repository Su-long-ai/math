# Hard rosters force a two-sided fresh denominator packet; denominator labels alone still saturate

Continue the original exact-(t) row notation. For a true row (E), write
[
 ho_E=Q_E/d_E=u_E/w_E
]
in lowest terms with (w_E>0). For an ordered pair (E	o F) define
[
 b_{E	o F}:=rac{w_F}{gcd(w_E,w_F)}.
]
By [fresh-row-denominator-quotient-and-gcd-spectrum.md](fresh-row-denominator-quotient-and-gcd-spectrum.md),
for a fixed anchor (E) and a fixed value of (b_{E	o F}), there are only
(Ln) actual private companions (F) at the same exact nonzero (t).

This note records the fixed-power consequence on the actual hard rosters
and the precise higher-order arithmetic that survives.

## 1. Small directed fresh quotients are power-small on every hard full square

Let a retained exact-(t) roster have (U) actual row occurrences, with
the original positive multiplicities/weights and (L=M^{o(1)}). For any
(Bge1), one anchor has at most
[
                         L n B                                  	ag{1}
]
companions with (b_{E	o F}le B), simply by summing the fixed-(b)
receiver over the (B) possible positive integers.

Hence the whole ordered square has at most
[
                         L n B U                                	ag{2}
]
such directed pairs. If
[
                         Uge n^{1+delta-o(1)}
]
and (0<eta<delta), take (B=n^eta). Then (2) is only
[
                         U^2 n^{-(delta-eta)+o(1)}.           	ag{3}
]
Thus after deleting a fixed-power-small part of the original full square,
one may require
[
                         b_{E	o F}>n^eta.                     	ag{4}
]

Apply the same deletion to the reversed orientation. The union still costs
only twice (2). Therefore on a (1-n^{-(delta-eta)+o(1)}) fraction of
the hard square, every surviving unordered pair satisfies **both**
[
 a_{EF}:=rac{w_E}{gcd(w_E,w_F)}>n^eta,qquad
 b_{EF}:=rac{w_F}{gcd(w_E,w_F)}>n^eta.                     	ag{5}
]
By construction
[
                         gcd(a_{EF},b_{EF})=1.                 	ag{6}
]

This extraction is pointwise on each hard roster. It uses neither a new
prime bank nor a changed row normalization.

## 2. The two coprime fresh factors lie inside the true secant denominator

Let
[
 s(E,F)=rac{ho_E-ho_F}{d_E-d_F}=rac{h_{EF}}{v_{EF}}
]
be reduced. The exact asymmetric-denominator valuation law on
`research/multi-prime-entropy-denominator` says that whenever the
(p)-adic exponents of (w_E,w_F) differ, the reduced denominator of
(ho_E-ho_F), and hence (v_{EF}), contains the full larger
prime-power exponent. In particular
[
                         a_{EF}b_{EF}mid v_{EF}.               	ag{7}
]
The weaker divisibility also follows directly from the two directed
fresh-quotient arguments. Combining (5)--(7), every surviving hard edge
has
[
                         v_{EF}>n^{2eta}.                      	ag{8}
]
More importantly, the displayed large divisor is already split into two
coprime direction-specific physical factors.

For the actual synchronized secant-projector primes (q_j),
[
 q_jmid D+lambda_jC_1,qquad q_j
mid C_1,
]
and the reduced secant denominator satisfies (v_{EF}mid C_1). Hence
[
                         gcd(q_j,v_{EF})=1                    	ag{9}
]
for every genuine name. Thus the surviving record carries two arithmetically
separated packets:

* the large denominator packet (a_{EF}b_{EF});
* the genuine numerator-side projector names (q_j).

No factor from one packet may silently be reused as a factor from the other.

## 3. Exact cycle conservation for the fresh quotient labels

The directed fresh labels have a higher-order identity which should be
preserved in any future C4/necklace argument. For every edge
[
 rac{b_{E	o F}}{b_{F	o E}}=rac{w_F}{w_E}.                	ag{10}
]
Therefore on every closed physical cycle
[
 E_1	o E_2	ocdots	o E_k	o E_1
]
one has the exact integer equality
[
 prod_{i=1}^k b_{E_i	o E_{i+1}}
 =
 prod_{i=1}^k b_{E_{i+1}	o E_i},                            	ag{11}
]
with indices modulo (k). On each individual edge the two factors in
(11) are coprime.

Thus fresh-denominator entropy is not a collection of independent edge
labels: prime powers flow around genuine cycles. Equation (11) is a lawful
multi-record invariant which keeps the physical row provenance.

## 4. Why (11) alone still cannot close the scalar count

There is a sharp arithmetic saturation model. Take abstract row
denominators (w_i) pairwise coprime (for instance distinct large primes).
Then
[
             b_{i	o j}=w_j,qquad b_{j	o i}=w_i.
]
Every nontrivial edge has two large coprime fresh factors, and (11) is
satisfied identically:
[
 w_2w_3cdots w_kw_1=w_1w_2cdots w_{k-1}w_k.
]
Hence neither the two-sided largeness in (5) nor the cycle conservation
law by itself gives a fixed-power edge bound. The denominator graph can
still be the complete graph.

This is an arithmetic-interface obstruction, not a claimed cubic physical
counterexample. It shows that the next saving must combine (11) with
information not present in the denominator labels alone: the genuine
moment coordinates, shared physical roots/outer records, the actual
projector primes, or a signed operator.

## 5. Useful successor interface

On any full-exponent hard source one may now start **after** the following
normalization, with no loss of fixed-power mass:

1. every edge is a genuine original eight-root pair;
2. both directed fresh quotients exceed (n^eta);
3. the two are coprime and their product divides the exact secant
   denominator;
4. all actual projector primes are coprime to that denominator packet;
5. on every physical C4/necklace, the directed fresh labels obey (11).

A viable next theorem should exploit the coexistence of this denominator
flow with one of the repository's real multi-record carriers (private C4,
induced necklace, shared outer record, or separated-bank rectangle).
A theorem stated only for the abstract (w_i)'s cannot work, by §4.

**The unrestricted scalar eighth remains OPEN.**
