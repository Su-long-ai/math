# A positive reduction to cross-coprime four-root words

18 December 2026 UTC. **An equivalence for the frozen-height energy envelopes, not an upper bound on the cross-coprime words.** This reduction is independent of the signed singleton receiver, long-rich angular masks, or spectral approximation by a portfolio.

Fix \(V\ge2\), \(L=\log V\), a frozen cutoff \(y\le C L^{3/2}\) with fixed \(C\), and any genuine prime palette \(B\subseteq\{p:p\le y\}\). Let \(A_B(H)\) be the positive integers at most \(H\) supported on \(B\), \(N_B(H)=|A_B(H)|\), and \(E_B(H)\) its ordered integer additive energy. Use the same \(B,y\) at every actual \(1\le H\le V\).

Define \(C_{\perp,B}(H)\) as the number of ordered words \((x,x',y,y')\in A_B(H)^4\) satisfying
\[
            x-x'=y-y'=k\ne0,\qquad \gcd(xx',yy')=1.
\]
The two shores are labelled: no prime factor can occur on both shores of one word. The two roots on each shore are distinct since \(k\ne0\), but may share primes **within** their shore. No fixed colour split is part of this definition.

Write \(Q_B(H)=N_B(H)^2\) and let \(R_B(H,h)\) count actual ordered pairs \((x,y)\in A_B(H)^2\) with \(x-y=h\). The following pointwise convolution has a factor \(V^{o(1)}\) uniform in all the indicated \(B,y,H\):
\[
 C_{\perp,B}(H)\ \le\ E_B(H)\ \le\
 V^{o(1)}\!\!\!\sum_{\substack{g\le H\\g\text{ supported on }B}}
          \bigl(C_{\perp,B}(H/g)+Q_B(H/g)\bigr).                 \tag{1}
\]

## 1. A local inequality on a genuine primitive difference row

For a physical \(h\ne0\), split the actual pairs in \(R_B(H,h)\) by their exact \(g=\gcd(x,y)\). Thus \(g\mid |h|\). Let \(r_g(H,h)\) be the size of such a bin. For each pair divide both entries by its \(g\), obtaining a genuine primitive witness \(w=(u,v)\) in \(A_B(H/g)^2\) with exact difference \(h/g\). This division is injective within its bin.

Assign each prime in \(B\) an independent fair red or blue colour. For a true witness set
\[
 Z_w=2^{\omega(uv)}\mathbf 1_{\{u\text{ is supported on red},\
                              v\text{ is supported on blue}\}},
 \qquad
 r_g(H,h)^2\ \le\ \mathbb E\Big(\sum_w Z_w\Big)^2 .
\]
Here \(\omega\) counts distinct primes, and the integer \(1\) has empty support. The inequality is Jensen: each genuine witness has \(\mathbb E Z_w=1\) because its two primitive supports are disjoint. In particular one does not assert that an unweighted randomly coloured coefficient is the original coefficient.

For two true witnesses \(w=(u,v)\), \(w'=(u',v')\) in the **same** bin, the exact product expectation is
\[
 \mathbb E(Z_wZ_{w'})
 =\mathbf 1_{\{\gcd(uu',vv')=1\}}\,
    2^{\omega(\gcd(u,u')\,\gcd(v,v'))}.                           \tag{2}
\]
A shared prime on opposite shores makes the colour conditions incompatible; in every compatible word the factor two occurs once for each shared, same-shore prime. Equivalently, the survival probability in the compatible unweighted model is \(2^{-\omega(uu'vv')}\). All these claims condition on the actual word, not on independent placements of its endpoints.

The actual identity \(u-v=u'-v'=h/g\) transposes to
\(k=u-u'=v-v'\). For \(k\ne0\), the two same-shore gcds in (2) are coprime in a compatible word, and their product divides the literal \(|k|\). Thus the strict contribution is weighted by at most \(2^{\omega(|k|)}\); neither a smoothness assumption on \(k\) nor a divisor estimate at zero has been used. At \(k=0\) the witnesses are identical. That diagonal instead carries weight \(2^{\omega(uv)}\) and pays only for the number of genuine pairs. The usual elementary bound on distinct factors gives \(2^{\omega(n)}\le V^{o(1)}\) uniformly for \(1\le n\le V^2\).

This also gives a local necessary structure: whenever \(r_g(H,h)\ge V^\epsilon\) for a fixed \(\epsilon>0\), the bin has at least \(r_g(H,h)^2 V^{-o(1)}\) ordered **strict** compatible words. The complete diagonal at that bin costs only \(r_g(H,h)V^{o(1)}\). This is not a count of arbitrary words with a prescribed gap and does not give an upper bound on the bin.

## 2. Sum the real bins at the real scaled heights

For \(h\ne0\), Cauchy over the actual \(g\mid |h|\) costs at most \(\tau(|h|)=V^{o(1)}\). After Jensen and (2), keep \(g\) fixed and sum over its literal \(h/g\ne0\). The strict compatible words are a subset of \(C_{\perp,B}(H/g)\): each has one uniquely determined \(h/g=u-v\), so no cross-frequency multiplicity is created by this enlargement. Restricting to \(h/g\ne0\) in fact omits no strict compatible word: \(u=v\) and \(u'=v'\) under cross-coprimality would force all four roots to be \(1\). Genuine identical witnesses sum to at most \(Q_B(H/g)\), with the weight budget above. The original \(h=0\) energy is exactly \(Q_B(H)\), handled separately and absorbed by \(g=1\) in (1).

For any fixed \(\lambda>2/3\), put
\[
\begin{aligned}
 M&=\int_1^V E_B(H)H^{-\lambda}\frac{dH}{H},
 &M_\perp&=\int_1^V C_{\perp,B}(H)H^{-\lambda}\frac{dH}{H},\\
 D&=\sup_{1\le H\le V}H^{-\lambda}E_B(H),
 &D_\perp&=\sup_{1\le H\le V}H^{-\lambda}C_{\perp,B}(H).
\end{aligned}
\]
Then
\[
 M_\perp\le M\le V^{o(1)}(1+M_\perp),\qquad
 D_\perp\le D\le V^{o(1)}(1+D_\perp).                            \tag{3}
\]
Indeed, in the integral \(U=H/g\) contributes exactly \(g^{-\lambda}\), with \(1\le U\le V/g\); for the supremum use \(H^{-\lambda}=g^{-\lambda}(H/g)^{-\lambda}\). All the terms are nonnegative. The entire actual \(g\)-menu is paid by the frozen Euler product \(\sum_{g\text{ supported on }B} g^{-\lambda}=V^{o(1)}\). Also choose a fixed \(1/3<\alpha<\lambda/2\) (with \(\alpha<1\)). Rankin gives \(N_B(U)\le V^{o(1)}U^\alpha\) since \(\log\prod_{p\le y}(1-p^{-\alpha})^{-1}=o(L)\). Thus \(Q_B\) contributes \(V^{o(1)}\) to both norms. In (1) and (3), the notation \(V^{o(1)}\) can be taken to mean \(V^{\epsilon(V)}\) with \(\epsilon(V)\to0\) uniformly over the frozen palettes and heights for each fixed \(C,\lambda\).

For S01, take \(V=2T\), \(y=(\log T)^{3/2}\), and the full actual palette. A bound \(M_\perp=V^{o(1)}\) for a fixed \(\lambda<3/4\), or a uniform frozen estimate \(C_{\perp,B}(H)\le V^{o(1)}H^\beta\) for a fixed \(\beta<3/4\) (choose \(\max(\beta,2/3)<\lambda<3/4\)), would give the requested fixed power: integrate the nondecreasing \(E_B\) over the genuine interval \([T,2T]\), or use \(D\) directly. The original even dyadic stock is a subset of the stock at \(T\). The two-way comparison in (3) concerns the **same frozen** \(B,y,\lambda,V\); it is not a claim that a pointwise even-dyadic estimate at its own varying cutoff implies uniform bounds at every smaller height with a larger frozen cutoff.

Neither a uniform bound on each fixed red/blue pair of palettes nor nonlinear averaging is necessary for this positive reduction. Conversely, no bound \(V^{o(1)}\) on the cross-coprime envelopes is proved here. The general strict words, with two true opposite prime supports and the same actual \(k\), remain to be estimated.

## 3. Explicit loss below the Chebyshev scale

The comparison in (3) is sharper than a divisor-maximum estimate
suggests. Fix \(2/3<\lambda<3/4\) and
\[
                  \tfrac32(1-\lambda/2)<\nu<1 .
\]
Uniformly over the frozen family above, for \(L=\log V\) and all
large \(V\),
\[
 M\le e^{O(L^\nu)}(1+M_\perp),\qquad
 D\le e^{O(L^\nu)}(1+D_\perp).                                  \tag{4}
\]
The constants may depend on the fixed cutoff bound \(C\), \(\lambda\)
and \(\nu\), not on \(B,y,H\). Both reverse inequalities remain trivial.

Choose a fixed \(\sigma\) with \(1/3<\sigma<\lambda/2\) and
\(a_\sigma=\tfrac32(1-\sigma)<\nu\). For \(j=0,1\) and
\(\sigma\le t\le1/2\) the elementary Euler bound is
\[
 \sum_{g\text{ supported on }B}2^{j\omega(g)}g^{-t}
   =\prod_{p\in B}\left(1+\frac{2^j p^{-t}}{1-p^{-t}}\right)
   \le \exp(O(L^{\frac32(1-t)})).
\]
Indeed, the logarithm is \(O_t(\sum_{p\le y}p^{-t})\), bounded
here even by the corresponding sum over all integers. No
worst-case divisor count on an integer of height \(V\) is used.

For each physical \(h\ne0\) use weighted Cauchy in the actual
gcd bins instead of the unweighted bound in Section 2:
\[
 R_B(H,h)^2\le
     \left(\sum_{g\mid |h|,\ g\text{ supported on }B}g^{-\lambda/2}\right)
     \sum_{g\mid |h|,\ g\text{ supported on }B}g^{\lambda/2}r_g(H,h)^2 .
                                                                    \tag{5}
\]
The first factor is at most the Euler sum at \(t=\lambda/2\).
In the second factor \(U=H/g\) leaves weight \(g^{-\lambda/2}\)
in either norm, hence costs that same Euler sum again. In each
bin (2) still applies, with unchanged same-row Jensen and
the unchanged literal transposition. No additional sum over
physical difference addresses occurs.

For a strict compatible word after division by \(g\), put
\(r=\gcd(u,u')\) and \(s=\gcd(v,v')\). Compatibility implies
\(\gcd(r,s)=1\); both divide the literal nonzero difference
\(k=u-u'=v-v'\). Thus \(k=rsj\) for an integer \(j\ne0\).
Write \(\mathcal R_Z(d)\) for the ordered true difference
count at height \(Z\) in the frozen stock. For fixed \(r,s\),
division by the two real gcds and then positive enlargement
give at most
\[
 \sum_{j\ne0}\mathcal R_{U/r}(s j)\mathcal R_{U/s}(r j)
      \le \sqrt{E_B(U/r)\,E_B(U/s)}.                            \tag{6}
\]
Put \(E_B(Z)=0\) for \(Z<1\). In the supremum norm (6) is at most
\(D U^\lambda(rs)^{-\lambda/2}\). In the integral norm the
Cauchy bound in the **same** variable \(U\), followed by the
two height changes, gives at most \(M(rs)^{-\lambda/2}\).
Each height range ends at most at \(V\), including \(U\le V/g\)
inside (5).

Let \(J=\exp(L^\nu)\). For \(rs\le J\), the weight in (2) is at
most \(rs\le J\), and each word has its two gcds uniquely; charge
its unweighted count to \(C_{\perp,B}(U)\), with no \(r,s\)
menu cost. For \(rs>J\), use (6) and sum with its exact color
weight (or a positive enlargement):
\[
 \sum_{\substack{r,s\text{ supported on }B\\rs>J}}
            2^{\omega(r)+\omega(s)}(rs)^{-\lambda/2}
 \le J^{-(\lambda/2-\sigma)}
          \left(\sum_{r\text{ supported on }B}2^{\omega(r)}r^{-\sigma}\right)^2.
\]
This is \(\exp(-(\lambda/2-\sigma)L^\nu+O(L^{a_\sigma}))\).
It is small enough to absorb the corresponding copy of the
original \(M\) or \(D\), even after both outer Euler factors
in (5), since \(a_\sigma<\nu\).

The true \(k=0\) terms are the identical witnesses in (2).
Their total at any fixed \(U\), after summing the actual
normalized \(h/g\) rows, is bounded by
\[
  \Big(\sum_{u\in A_B(U)}2^{\omega(u)}\Big)^2
       \le U^{2\sigma}\exp(O(L^{a_\sigma})).
\]
This is the elementary weighted Rankin estimate from the
same Euler product. The original \(h=0\) diagonal is bounded
by this quantity at height \(H\) as well. Since \(2\sigma<\lambda\),
their normalized integral and supremum are both covered by
the claimed loss. This completes (4).

In particular \(\exp(O(L^\nu))=\exp(o(L/\log L))\). A **relative**
contraction \(M_\perp\le \exp(-cL/\log L)M\), or the analogous
\(D_\perp\le \exp(-cL/\log L)D\), for fixed \(c>0\) at the same
frozen cutoff and a fixed \(\lambda<3/4\), would suffice:
absorb the relative term in (4) and then pass to the requested
dyadic stock. A contraction proved only for \(H\ge V^\kappa\)
would require paying the smaller heights separately; the
bound \(E_B(H)\le H^3\) suffices for fixed
\(\kappa< (3/4-\lambda)/(3-\lambda)\).
Neither relative contraction is proved here. The
[Harper–Matthiesen–Shparlinski estimate](https://arxiv.org/abs/2612.05935)
saves on the scale \(L/\log L\) relative to the cube of the
smooth count, **not** relative to the actual \(M,D\) or to the
energy at a genuine extremal height.

## 4. Sharper relative loss by retaining the short-gap divisors

If the diagonal cost is kept as an **additive** term, the
coefficient multiplying the cross-coprime norm is smaller.
For the same fixed \(\lambda\), choose fixed exponents
\[
 \kappa_0=\frac{6-3\lambda}{5}<\nu<1,\qquad
 \tfrac32(1-\lambda/2)<\kappa_d<1 .
\]
Then, uniformly in the same frozen family,
\[
 \begin{split}
 M&\le \exp(O(L^\nu))\,M_\perp+\exp(O(L^{\kappa_d})),\\
 D&\le \exp(O(L^\nu))\,D_\perp+\exp(O(L^{\kappa_d})).
 \end{split}                                                     \tag{7}
\]
In this application \(\kappa_0\) tends to \(3/4\) as
\(\lambda\) increases to \(3/4\).

First, for \(0<t<1\) and a **literal nonzero** integer \(d\)
of absolute value at most \(V\),
\[
 \sum_{a\mid |d|}2^{\omega(a)}a^{-t}
   \le \prod_{p\mid d}\left(1+\frac{2p^{-t}}{1-p^{-t}}\right)
   \le \exp(O_t(L^{1-t})).                                       \tag{8}
\]
For \(p\le L\), bound the logarithm by the sum of \(n^{-t}\)
over all integers \(2\le n\le L\). The number of prime factors
\(p>L\) is at most \(L/\log L\), and their individual weights
are \(O_t(L^{-t})\). This uses no smoothness of \(d\).

Put \(\eta=(3\lambda-1)/5\). Then
\(1-\eta=\tfrac32(1-\lambda+\eta)=\kappa_0\), and
\(\lambda-\eta>1/3\). In (5), replace the two exponents
\(\lambda/2\) by \(\eta\). For the first factor use (8) on
the original \(h\ne0\), even ignoring its smooth divisor
restriction. For the second use the genuine height change,
leaving \(g^{\eta-\lambda}\), and the full frozen Euler
sum at \(t=\lambda-\eta\). Together the outer loss is
\(\exp(O(L^{\kappa_0}))\).

For the large-\(rs\) tail, retain the two short-gap energies
\[
 \mathcal D_Z(b)=\sum_{j\ne0}\mathcal R_Z(bj)^2
\]
in (6) before enlarging to entire short-stock energies. With
\(J=\exp(L^\nu)\), fix a sufficiently small \(\epsilon>0\).
The same strictly nonzero physical \(k=rsj\) and the weighted
Cauchy inequality give the following upper bound at height \(U\):
\[
 \sum_{\substack{r,s\text{ supported on }B\\rs>J}}
    2^{\omega(r)+\omega(s)}
         \sum_{j\ne0}\mathcal R_{U/r}(sj)\mathcal R_{U/s}(rj)
 \le J^{-\epsilon}
   \sum_{r,s\text{ supported on }B}
       2^{\omega(r)+\omega(s)}r^{\eta+\epsilon}s^{\epsilon-\eta}
               \mathcal D_{U/r}(s).                              \tag{9}
\]
Indeed multiply by \((rs/J)^\epsilon\) on the tail, then use
\(2ab\le(r^\eta/s^\eta)a^2+(s^\eta/r^\eta)b^2\). The two
sums agree after interchanging \(r,s\) on the symmetric enlarged
domain. Legitimate compatible words have coprime \(r,s\) and
were already mapped to the true common \(j\); no such relation
is imposed on the artificial terms added only for this upper
bound.

For each fixed \(r\), a term of \(\mathcal D_{U/r}(s)\) has a
literal **nonzero** short gap \(d=sj\). Thus the \(s\)-sum
costs at most \(\exp(O(L^{1-\eta+\epsilon}))E_B(U/r)\) by
(8) at \(t=\eta-\epsilon>0\). In either normalized norm,
changing the actual height \(U/r\) leaves \(r^{-\lambda}\).
The full weighted Euler sum in \(r\) costs
\(\exp(O(L^{\frac32(1-\lambda+\eta+\epsilon)}))\).
Choose \(\epsilon>0\) so that \(\eta-\epsilon>0\),
\(\lambda-\eta-\epsilon>1/3\), and both displayed loss
exponents are strictly below \(\nu\). The factor
\(J^{-\epsilon}\) then pays (9) by a small relative multiple
of the original norm even after the outer loss. Positivity
allows all the integral upper truncations to stay at or
below \(V\), and \(E_B(Z)=0\) for \(Z<1\) as before.

The color weight for \(rs\le J\) still costs at most \(J\)
per actual word. The true diagonal charges from Section 3
are unchanged: choose there \(\sigma<\lambda/2\) close
enough to \(\lambda/2\) that \(\tfrac32(1-\sigma)<\kappa_d\).
They give the additive term in (7), including the new outer
loss, not an extra factor on \(M_\perp,D_\perp\). Absorbing
the large-\(rs\) term proves (7).

The separation of the diagonal is meaningful at this scale.
For the full palette at \(y=L^{3/2}\), let \(P\) count the
primes in \([y/2,y]\) and \(m=\lfloor P y^{-\lambda/2}/4\rfloor\).
Their squarefree \(m\)-fold products are at most \(H_0=y^m\le V\)
for large \(V\). Since \(\binom Pm\ge(P/m)^m\),
\[
          H_0^{-\lambda}N_B(H_0)^2\ge 16^m .
\]
By the prime number theorem, \(m\) has order
\(L^{\frac32(1-\lambda/2)}/\log L\). Thus the isolated
diagonal can exceed \(\exp(O(L^\nu))\) for \(\nu\) below
\(\tfrac32(1-\lambda/2)\). This does not assert that no
other treatment of the diagonal is possible.

In particular a relative
contraction \(\exp(-c L^\mu)\) in either norm for any fixed
\(c>0\) and \(\kappa_0<\mu<1\) would be enough, by choosing
\(\kappa_0<\nu<\mu\). The remaining additive term is already
subpower. This lowers the required relative scale but
does not establish a contraction or an energy upper bound
at the target exponent.
