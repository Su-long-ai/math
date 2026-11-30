# The public cubic cut and the unrestricted fixed-cubic moment

This note compares targets, not proofs of the remaining upper bound.
The catalogue task [L-goldbach-cut-5b31165ddb202c44682a5942](https://www.movan.tech/goldbach/?lemma=L-goldbach-cut-5b31165ddb202c44682a5942)
has the following explicit mathematical content as recorded in the
task readout. It fixes \(P\in\mathbb Z[X]\) of degree three and
\(\varepsilon>0\), assumes \(M\ge2\), \(A\subset[1,M]\cap\mathbb Z\),
and \(n=|A|> M^{\varepsilon/3}\). Among the ordered equalities
\(\sum_{i=1}^4P(x_i)=\sum_{i=1}^4P(y_i)\), it counts those satisfying:

1. the eight roots are distinct;
2. for every choice of two positive and two negative slots, both
   their ordinary sums and their sums of squares are unequal;
3. the whole ordinary sums are unequal;
4. there is no integer \(z\in[1,M]\) with
   \(P(z)=P(x_1)+P(x_2)+P(x_3)\).

It asks for an \(O_{P,\varepsilon}(M^\varepsilon n^5)\) upper on
this count. The private working proof is not part of this repository;
the restrictions above are not inferred from that private proof.

**Equivalence.** Uniformly in fixed \(P\) and for every
\(\varepsilon>0\), this target is equivalent to
\[
  T_P(A)=\int_{\mathbb T}\left|\sum_{x\in A}e(\theta P(x))\right|^8\,d\theta
       \ \ll_{P,\varepsilon}\ M^\varepsilon n^5
\]
over all \(A\subset[1,M]\). The delicate point is the reverse
implication, in particular the excluded triple that can be
represented by an external root outside \(A\).

## Elementary reductions on the positive tail

By removing the finitely many head integers up to a constant
depending only on \(P\), we may assume \(P\) is injective,
\(P(x)\) has one constant nonzero sign, and \(3a x+b\) is a
nonzero integer of one sign on \(A\), where
\(P=aX^3+bX^2+cX+d\). It suffices to prove the unrestricted
bound on this tail, since Minkowski gives
\[
 T_P(A)^{1/8}\le T_P(A_{\rm tail})^{1/8}+O_P(1).
\]
The exception estimates below are claimed on this tail, not for
each possible individual head tuple under arbitrary replacements.

A fixed nonzero value \(V=P(u)-P(v)\), with \(u,v\in[1,M]\),
can be completed in \(O_{P,\eta}(M^\eta)\) ways for every
\(\eta>0\). The nonzero integer \(u-v\) divides \(V\), and once
that signed divisor is fixed, the remaining equation is a genuine
quadratic. This argument is independent of \(u,v\) belonging
to \(A\) and independent of the tail trimming. In particular the
difference counts \(r(V)\) on \(A^2\) have \(r(0)=n\),
and their second moment is \(O_{P,\eta}(M^\eta n^2)\). Hence
\[
 \int|F_P|^4\ll_{P,\eta} M^\eta n^2,\qquad
 \int|F_P|^6\ll_{P,\eta} M^\eta n^4,\qquad
 T_P(A)\ll_{P,\eta} M^\eta n^6
\]
by orthogonality and the trivial supremum bound \(n\).

## Every discarded family costs at most the target scale

* **A repeated root across signs.** Cancel it and count a
  sixth-moment tuple with \(n\) choices of the cancelled root.
  Cost \(O_{P,\eta}(M^\eta n^5)\). If the only repeated slots
  are on the same sign, identify one specified pair of identical
  slots, fix five of the remaining seven, and leave a pair of
  opposite signs. Their prescribed difference cannot vanish
  (injectivity and no cross repeat), so the binary count gives
  the same bound.
* **One specified ordinary pair sum matches.** Fix any three of
  the four marked roots and determine the fourth by the sum.
  Of the other four slots choose two of opposite signs, then
  determine the last opposite signed binary pair at a nonzero
  difference since all actual roots can now be assumed distinct.
  Cost \(O_{P,\eta}(M^\eta n^5)\). If instead the two specified
  sums of squares match, fix the two positive roots and use
  the divisor bound for representations of a nonzero integer as
  a sum of two squares for the two negative roots. Complete the
  other four as before. This costs \(O_{P,\eta}(M^\eta n^4)\),
  with smaller intermediate divisor exponents. There are
  only boundedly many marked slot choices.
* **One fixed whole ordinary defect, including zero.** Encode a
  positive ordered triple by its actual ordinary sum \(s\) and
  \(P\)-sum \(t\). With \(w=3a x+b\) the depressed identity
  \[
    w^3=27a^2P(x)+(9ab^2-27a^2c)x+b^3-27a^2d
  \]
  shows that its transformed ordinary and cube sums are fixed.
  Then \(s_w^3-\sum w_i^3=3(w_1+w_2)(w_1+w_3)(w_2+w_3)\)
  is a nonzero integer (all \(w_i\) have the same sign).
  Its signed factorization determines the ordered triple in
  divisor-many ways. Now fix the actual fourth positive and
  fourth negative roots in \(n^2\) ways. The two triples
  must lie at a fixed translate of their \((s,t)\) labels.
  Choosing the first triple in \(n^3\) ways and using the
  label multiplicity on the other gives
  \(O_{P,\eta}(M^\eta n^5)\). A fixed whole ordinary defect is
  not freely summed over.
* **The first positive triple is representable as one \(P\)-value.**
  Choose its first two actual roots, \(x_1,x_2\), in \(n^2\) ways.
  If \(P(z)=P(x_1)+P(x_2)+P(x_3)\) with any \(z\in[1,M]\),
  the actual pair \((z,x_3)\) satisfies
  \[
    P(z)-P(x_3)=P(x_1)+P(x_2)\ne0.
  \]
  Thus there are only \(O_{P,\eta}(M^\eta n^2)\) first triples,
  even though \(z\) need not lie in \(A\). For each choose three
  of the negative roots in \(n^3\) ways. The two remaining
  roots have opposite signs and a prescribed nonzero cubic
  difference on the all-distinct branch. After adjusting
  \(\eta\) the total is \(O_{P,\eta}(M^\eta n^5)\).

Consequently the complement of the task predicate costs
\(O_{P,\eta}(M^\eta n^5)\) for every \(\eta>0\) on the tail.
If \(n\le M^{\varepsilon/3}\), the weaker bound
\(M^{\eta}n^6\) already gives \(M^{\varepsilon}n^5\) by choosing,
for instance, \(\eta=\varepsilon/3\). Otherwise apply the exact
task at exponent \(\varepsilon\) to the permitted family and add
the complement estimate. The unrestricted-to-restricted
implication is by inclusion. This proves equivalence without
assuming any nonzero ordinary condition on the uncontrolled
solutions. The excluded families do not make the hardest
global estimate easier asymptotically.

## Interface with the current inverses and the known literature

For a near-saturation hypothesis \(T_P(A)\ge n^{6-\delta}\)
at \(n\asymp\sqrt M\), the
[weighted proper-octagon inverse](crt-weighted-psd-simple-octagons.md)
works for this fixed \(P\). Choose \(a+b<1/2\) with a fixed gap.
Its total lower over prime pairs is
\(n^{6-2(a+b)-O(\delta)}/(\log n)^2\);
a fixed actual ordered tuple carries \(O(1)\) prime labels.
Thus one may discard all the task's excluded families at
target-scale cost without destroying this particular inverse.
At much larger dominant \(p\) scales the lower is smaller, and
this direct global subtraction is **not** valid. One separate
large-\(p\) removal in the partial-transpose regime \(R=pqr<n\)
does work for excluded representable triples: choose all four
positive roots (only \(M^\eta n^3\) possibilities), and then two
negative roots in their prescribed \(R\)-cells of size
\(n^{1+O(\delta)}/R\). Their two mates have a prescribed \(P\)-sum
and therefore divisor-many completions on a sufficiently long
same-sign depressed tail. To see the latter, \(w+v\) divides
the nonzero adjusted score \(w^3+v^3+k(w+v)\) and determines
their product. The upper is \(M^\eta n^5/R^2\), smaller than
the partial-transpose \(n^{6-O(\delta)}/R^3\) for \(R<n\) by a
fixed power. No blanket removal of all public excluded
classes is claimed at those high prime scales.

[Hughes–Wooley, Theorem 4.1 and Conjecture 4.2](https://arxiv.org/abs/1911.12262)
separate the proved \(M^{1+\eta}n^4\) cubic upper from the
dimensionally sharper expected restriction estimate.
[Althöfer–Chen–Perelli–Pintz, Theorem F](https://arxiv.org/abs/2611.09386)
still uses that \(M^{1+\eta}n^4\) input for recent polynomial
Goldbach exceptional-set bounds; it does not supply the new
\(n^5\) estimate. No direction of the equivalence proved here
settles that estimate.
