# Native surface-menu pricing with one shared physical level label

This applies the [original indicator entropy pricing interface](original-indicator-entropy-pricing-interface.md) directly to the varying-carrier obstruction left by the inverse-sieve route. It is a global estimate over actual nonzero native levels, not a fixed-t point bound and not an assumption that every roster lies on one surface.

Use the original hereditary indicator A, T=K n^(5+kappa), q=8/(5+kappa), M<=n^C. Let p~P=n^beta be a genuine native bank p|t!=0, with the actual cold raw/score binary screens regenerated as in the existing native four-slot lemma. Each original root score cell on the retained A_p has size <=n P^(-1+eta), where (5+kappa)eta<kappa/4. Keep the real physical row-product weights and exact t. On the screens the original directed raw gaps j=x-y,k=u-v and the first score g=f(x)-f(y) are p-units. For the second original row use its own actual untransposed presentation; fixed physical transposes may be used separately provided their live charts are retained.

At a fixed native p, a row signature (x,y,u,v) mod p maps to (j,k,g) mod p with at most four preimages on j,k!=0 for p>3. Indeed given j, y=x-j and
    g=j*(3x^2-3jx+j^2+k0)
with fixed depressed cubic coefficient k0; the leading coefficient 3j is nonzero. The lower chord's score is g-t=g mod p, so the same quadratic read applies independently using k. This is a genuine finite-field degree bound, not an integer decoder, and it does not claim injectivity when a gap vanishes.

Suppose for each actual (p,t) in some marked substock there is a label a(p,t) of a **pair** of nonzero surface polynomials F_left,F_right in the three variables (J,K,G) over F_p, degrees <=D, such that the two actual row signatures lie on their respective zero sets. The label may depend arbitrarily on the exact t before sampling the two rows, and can encode two different carriers. It is not necessary that the source and target polynomials coincide. Only require their reductions to be genuine nonzero polynomials, not a characteristic-zero equation whose entire coefficients vanish mod p. The same statement works with arbitrary supplied sets of <=C D p^2 points in (J,K,G).

A degree-D nonzero polynomial has at most D p^2 zeros in F_p^3 by the elementary Schwartz--Zippel bound (use D<p in the interesting range). Thus given p and the **single joint carrier label** a, there are <=4D p^2 possible raw signatures on each shore. There are at most 16D^2 p^4 full eight-slot raw residue types, irrespective of how many exact t's use that label. This is the key: no independent label is charged to each row, and no extra factor counting exact levels occurs when one takes the union of the actual physical types.

## 1. Cardinality menu bound over the whole native bank

Suppose at each p the possible joint carrier labels form a menu of size <=J, chosen before the actual measured octet (it may depend on all of A and the actual level-to-carrier assignment). For any fixed full residue type, each physical raw cell has size <=n P^(-1+eta), as it refines a retained score cell. Holder and the original hereditary moment bound give
    number of true ordered scalar octets of this type
         <= K product_(i=1)^8 |A_(p,ri)|^((5+kappa)/8)
         <= T P^(-(5+kappa)(1-eta)).
This is a bound for the complete original scalar equality, so restriction to actual t, weights <=1, and chosen carrier can only decrease it.

Sum the 16D^2 J p^4 types, and then the O(P/log P) true bank primes. The total original marked mass is
    <= C T D^2 J P^(-kappa+(5+kappa)eta)/log P.          (1)
The denominator log P is the same bank-size factor as in the genuine native regeneration W0>>T/log P. Therefore any common stock with
    D^2 J <= P^(kappa-(5+kappa)eta-c)
for fixed c>0 is power-small relative to that native reservoir. This remains true for arbitrary actual level assignments and unequal source/target polynomials.

In particular a **single** bounded-degree surface per p (or a polylogarithmic total menu) cannot contain the native regenerated mass on both shores across its real levels. This is strictly stronger than a local statement about one t. On a hypothetical high-energy stock with variable surfaces the unresolved part is the number of genuinely different joint carrier reductions, not their mere existence.

## 2. An average entropy form without worst-case menus

Let B be the actual unrenormalized marked mass carrying these two surfaces, and let Q be its normalized physical distribution with the actual attached p and label a. A true octet with nonzero level has only O_(C,beta)(1) possible native bank primes; hence its marginal density relative to original pi is <=C T/B. Use the conditional entropy theorem on the actual auxiliary label
    Z=(p,a,all eight actual raw residues mod p).
Given Z each of the eight original roots lies in one cold raw cell, so H(X_i|Z)<=log n-(1-eta)log P. Also
    H(Z)<=H(p)+H(a|p)+log(16D^2(2P)^4)
        <=5 log P+H(a|p)+2 log D+O(1).
The original entropy inequality, with the explicit native-copy constant and polylog factor L, gives
    B <= L T exp(H(a|p)+2log D) P^(-kappa+(5+kappa)eta).   (2)
The cardinality proof in (1) has a sharper log P denominator; (2) instead permits enormously many rare labels if their actual conditional entropy is small. More generally replace 4 log P by the actual conditional entropy of the two residue signatures given p,a, or use soft lists and failure costs as in the original pricing note.

Hence on a near-full or subpower fraction of the native reservoir, any such carrier system of degree D must satisfy
    H(a|p)+2log D >= (kappa-(5+kappa)eta-o(1)) log P.
This gives a concrete **required surface-name entropy** and a sufficient closure criterion for the remaining rich-carrier alternative, with one shared joint label rather than two independent surface fees.

## 3. Limitation and next use

The existing Walsh/inverse-sieve reductions can supply real integer surfaces with two boundary lines on individual true levels. They do not yet supply a short or low-entropy collection of their reductions at the measured p, nor even guarantee that the same carrier describes the regenerated native products. A coefficient vector chosen separately at each t can have much larger entropy than the threshold above. A bounded degree alone does not bound its number of finite-field reductions by a subpower. Thus (1)--(2) are useful global pricing tools for that explicit residual, not a completed inverse-sieve transfer or unrestricted E8 proof.

Next: derive a genuine native carrier-label compression from the common level and the two-boundary/multi-slope structure, or produce a counterexample to any proposed compression. Do not treat characteristic-zero coefficient heights, local decoding, or levelwise interpolation as a free shared finite-field menu.
