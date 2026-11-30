# A rational code for four real roots, and its true native shifted contacts

**Proved at the actual ordered-\(q\) lock, for full four-root records.
This is not the unrestricted fourth-scale upper.** A single rational
coordinate encodes its entire exact block up to divisor multiplicity,
without assuming a small horizontal atom or using the typed quadratic
norms. Its two-block difference is automatically zero at the genuine
shared \(q\). Logarithmically many distinct shifts of that *same*
rational comparison have disjoint large exterior odd factors on almost
all the real locked weight.

## 1. A rank-one matrix of true gap products over the real horizontal

At actual nonzero \(d=f(a)+f(b)-f(c)-f(e)\), put
\[
 f(X)=X^3+kX,\quad H=a+b-c-e,\quad
 t=a-c,\quad w=b-e,\quad u=a-e,\quad v=b-c .
\]
Use nonzero true gaps and \(H\ne0\) as in the both-open native inverse;
all values have polynomial height in \(M\). The four real rational codes
are
\[
 C(B)=\frac1H
    \begin{pmatrix}tu&tv\\wu&wv\end{pmatrix},
 \qquad H=t+w=u+v .
\]
This matrix has rank one, and its row sums are the true own gaps \(t,w\),
its column sums the true crossed gaps \(u,v\). Each entry is a product of
two gaps meeting the same actual root, divided by \(H\). The first column
is zero modulo the native \(q\) where \(q\mid u,\ q\nmid H\);
the second is zero modulo the native \(s\) where \(s\mid v,\ s\nmid H\).
The nonvanishing column equals the vector \((t,w)\) modulo its marked
prime. Divisibility \(\ell\mid H\) is instead an actual pole test.

Indeed, at a prime \(\ell\mid H,\ \ell\nmid 3d\), the real sums satisfy
\(a+b=c+e=S\) in the field and \(d=3S(ce-ab)\). Thus
\[
       t w u v=(ce-ab)^2\ne0\pmod\ell .
\]
Each of the four **full real integers** \(t,w,u,v\) is therefore a
unit, so every entry has valuation \(-v_\ell(H)\), without a
squarefree assumption on \(H\). The same proof for
\(f(X)=\alpha X^3+\beta X\) includes \(\alpha\) in the excluded support.
This deletes no measured branch: primes dividing \(3d\) (or \(\alpha\))
are simply exempt from the conclusion.

**Uniform exact code bound.** Fix \(d\ne0\), an entry position, and
a nonzero rational value \(C_0\). If any genuine block realizes
\(C_0\), its height is automatically polynomial. Every prime of \(H\)
lies on the fixed support of \(3d\,\operatorname{den}(C_0)\) for a
realizing block, by the common poles above. The integer \(H\) has
only \(M^{o(1)}\) possibilities: a polynomial-height \(N\) has
\(M^{o(1)}\) integers of bounded polynomial height supported on its
primes, with arbitrary valuations, by the truncated Rankin estimate
in the [growing anchor lemma](anchored-invariant-mark-river.md).
For each \(H\), match the two actual signed gaps by factoring
\(H C_0\ne0\). Their shared actual root, these two gaps, and \(H\)
pin the entire four-root shape up to common translation: the three
related roots are pinned relative to one another, and the fourth
has coefficient \(+1\) or \(-1\) in \(H\). At common integer
translation \(j\), the cubic defect has quadratic coefficient \(3H\)
(\(3\alpha H\) in the primitive scale), hence at most two translations
give the exact \(d\). All solutions preserve actual root membership;
overcounting by all integer shapes is harmless. The freely attached
native labels each divide their own nonzero integer gap, so still
\(M^{o(1)}\) complete labelled records per entry at fixed \(d\).
In particular this uniform cap is independent of the fibres of \(H\)
or of any one actual root.

## 2. An exact short rational code menu is negligible even in this lock

Use the genuine [ordered-bottom \(q\) bins](locked-q-row-octagons-or-large-q-hexagons.md)
\(\lambda=(p,d,q,b_0,b_1)\). Put \(K_\lambda\) for their labelled block
counts (do not lock the independent \(s\) labels). In the usual setup
\[
 \sum_\lambda K_\lambda\ll M^{o(1)}n^4/P,\qquad
 W=\sum_\lambda K_\lambda^2
   \gg T/(P^2Q^2(\log n)^{O(1)}).
\]
Here \(P=n^a,Q=n^b,n\ge M^\sigma,T\ge n^{5+\delta}\) and
\(\kappa=1+\delta-a-2b>0\), with fixed slack. Bins
\(K_\lambda<n^{\kappa-\xi}\) are negligible in \(W\) for fixed small
\(\xi>0\). Positive refinements of the underlying records may be used
provided these lower and raw bounds still hold.

At each full first record allow an arbitrary list of at most \(J\)
exact rational values for a prescribed entry of the second. All such
pairs across the true bins cost \(M^{o(1)}J n^4/P\) by §1. Thus
\(J\le n^{\kappa-\xi}\) costs only a power-small fraction. This does
not require an exact-height diagonal bound in the ordered \(q\)
lock. It applies just as well to a list for the shifted entry difference
once the first entry is known. It concerns exact rational values, not
merely a height or congruence list, and gives no unconditional such list.

## 3. Rational additive sieve with the actual full-record weights

In each retained heavy \(\lambda\), use the uniform probability on
the genuine labelled records, independently on each side as in
\(K_\lambda^2\). Let \(X(I)\) and \(Y(O)\) be respectively any designated
entries in the first column of the two matrices. For some fixed
\(0<\theta<\kappa-\xi\), their exact squared atom sums are
\(\le n^{-\theta}\) by §1. They are rational polynomial-height
coordinates. Let \(c_0\) be a fixed rational polynomial-height shift,
permitting dependence on the locked bin. For any nonzero polynomial-
height rational twists \(\alpha(I),\beta(O)\) supplied separately
by the entire respective records, the probability that
\[
                 X(I)-Y(O)-c_0\ne0,\qquad
              (X(I)-Y(O)-c_0)\alpha(I)\beta(O)
                       \text{ is a rational square}
\]
is \(\ll M^{o(1)}n^{-\theta/2}\). Here are the needed modifications
of the [additive power-class sieve](bilinear-power-class-sieve.md):
take an independent auxiliary prime band \(Z\asymp n^{\theta/2}
\log^3(2M)\); discard the common denominators of \(c_0\) and set the
sample weight to zero whenever its own coordinate or twist is not
a unit where required for evaluation (coordinate zero is allowed).
A nonzero square pass has overwhelmingly many character tests one:
the nonzero integer numerators and denominators of the data, including
the tested difference, have only \(O(\log M/\log Z)\) prime divisors
in the band. For distinct auxiliary primes the finite residue operator
with kernel \(\chi_{\ell_1\ell_2}(x-y-c_0)\) has Euclidean norm
\(\sqrt{\ell_1\ell_2}\), by the complete additive Gauss sum and CRT.
Rational residues are defined only at primes where the reduced
denominator is a unit. Absorb each twist's signed characters in the
true sample weights, then compress; the absolute residue weight
never exceeds the unsigned compressed mass even if many whole
records have the same coordinate.

The squared compressed mass averaged over two distinct band primes
is \(\ll n^{-\theta}+\log^2(2M)/Z^2\). Indeed two unequal rational
coordinates have a nonzero cross numerator of polynomial height;
modular aliasing at both good primes requires two prime divisors of
this number. Equal exact coordinates cost their squared atom sum.
Use Cauchy in the prime-pair average for the two endpoint weights.
The diagonal primes cost \(O(\log Z/Z)\), and the other terms cost
\(O(Z[n^{-\theta}+\log^2(2M)/Z^2])\). This proves the stated bound,
with logs absorbed, even with different twists at the same actual
rational coordinate. The probability of exact difference zero is
\(\le M^{o(1)}/K_\lambda\), conditioning on the first code and using
the uniform entry cap on the second. No inference from native
prime randomness is used.

## 4. Exterior odd *numerator* factors at an exactly known native shift

For actual \(c_0=qj\), \(1\le j\le L=\lfloor\log(3M)\rfloor\),
every real pair in the locked bin has
\(X-Y-c_0\equiv0\pmod q\), with reduced denominator prime to \(q\).
This uses the true root gaps \(q\mid u\) on **both** records and
\(\gcd(H,q)=1\), not the formal q-row lock alone. Thus an exact
same-height assumption and even a top-row repeat prune are not
needed. The orientation using the second column is available in
the corresponding \(s\)-locked bins.

Prescribe any nonzero polynomial-height integer mask on each full
record separately, including its \(H\), all its native marks and
other fixed tags. Include \(q\) and the product of all primes
\(\le L\) in a common mask (the latter has logarithmic height
\(O(L)\)). The reduced denominator of any of these shifted differences
has support contained in the two \(H\)'s, so every *outside* odd
prime belongs to its **numerator**, not a pole. If the product of
outside odd primes is \(\le n^\tau\), enumerate that positive
squarefree integer and the sign in \(O(n^\tau)\) ways. Assign
each remaining odd prime to one eligible known mask. Its squarefree
contribution on each side is selectable by a separately specified
sorted divisor index, at a subpower total cost. Each fixed pair of
indices gives two separated label functions for §3, even though
a different pair of indices may realize each individual record
pair. For any fixed \(\tau<\theta/2\) with slack, the exceptional
mass is \(O(M^{o(1)}n^{\tau-\theta/2})\) per shift, uniformly in
each true heavy bin, plus the negligible exact zeros.

A logarithmic union loses \(o(W)\). On each surviving pair let
\(D_j>n^\tau\) be the true outside odd product for shift \(qj\).
These products are pairwise coprime: any shared prime would be
a unit on both denominators and divide \(q(j-j')\), excluded by the
common mask. Each is prime to the real native \(q\). All contacts
therefore coexist with that true native root-gap equality, and they
satisfy
\[
                    X-Y\equiv qj\pmod{D_j}.
\]
This conclusion is valid on the actual full product weight, whether
the separately isolated eight-distinct part or the shared-bottom
six-root alternative carries it (a positive part is not created by
the sieve). In the latter case all four-root codes are still
evaluated on the two original real marked blocks; no removed shared
root is varied independently.

If the \(D_j\)'s with their shifts were supplied, a fixed number
large enough in terms of the height and \(\sigma,\tau\), or all \(L\)
of them, makes their product exceed \(2M^{2C}\) for a height bound
\(M^C\) of the rational difference. Rational CRT reconstruction is
then unique: two candidates of that height and unit denominators
have a cross numerator of absolute value \(\le2M^{2C}\) divisible
by the product. With the first actual block known this recovers the
second code and hence leaves only \(M^{o(1)}\) possible real blocks.
The \(D_j\)'s still depend on that very second block. They cannot
be supplied free of charge or treated as a short code selector in
§2. No claim is made of privacy from an arbitrary genuinely
two-record mask, or of the unrestricted \(n^4\) cost.

As an exact check, the earlier ordered-row holdout in our notation has
\((a,b;c,e)=(21,9;42,261)\) and \((173,99;47,288)\),
with \(p=7,q=5,s_1=11,s_2=13,d=-17843679\).
Its first entries are \(-240/13\) and \(230\); their difference is
\(-3230/13\). The \(j=1,3,4\) shifted numerators have distinct odd
outside primes \(659,137,349\), respectively, even after excluding
all displayed native primes and both original horizontal supports.
This checks the real residue and valuation signs, not the
asymptotic mass assertion.
