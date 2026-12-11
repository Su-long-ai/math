# The whole fifth-scale pure-cubic endpoint can have only a vanishing reducible fraction

For \(A=[1,N]\), write \(\mathcal E_N\) for the full ordered original
eight-root equality \(\sum_{i\le4}x_i^3=\sum_{i\le4}y_i^3\) on \(A\).
Then
\[
 |\mathcal E_N|\sim cN^5,\qquad
 \#\{(X,Y)\in\mathcal E_N:\text{proper, and }P_X-P_Y
       \text{ is a cubic of Galois group }S_3\}=(1-o(1))|\mathcal E_N|.
\]
There is consequently also a **positive**, score-lattice-primitive example
at **critical height** \(M\asymp n^2\) with the same conclusion on the entire
unmasked original octet stock. This is stronger than the [one-layer
cliques](support-full-genuine-same-score-s3-cliques.md) as a baseline
obstruction. It does not contradict a genuinely excess-dependent
supplier with \(T_8\ge n^{5+\delta}\), and does not touch arbitrary sparse
input. The argument uses neither a model distribution nor a change of
original word weight.

## 1. Fixed actual inert residue data: reduction to ordinary shifted sums

Use \(e(z)=e^{2\pi iz}\), \(f_N(\alpha)=\sum_{1\le x\le N}e(\alpha x^3)\).
The exact input from [Brüdern–Wooley, *The asymptotic formulae in Waring's
problem for cubes*, equations (2.1), (2.5), and (2.8)](https://www.math.purdue.edu/~twooley/publ/5cubes3.pdf#page=5)
is the ordinary eighth-minor-arc result of Boklan, together with their
major-arc bound. Let \(\mathcal M_K\) denote the union over reduced
\(a/q,\ q\le K\), of \(|\alpha-a/q|\le K N^{-3}\) on the circle.
For fixed \(K\) their estimates imply
\[
 \limsup_{N\to\infty}N^{-5}
     \int_{\mathbb T\setminus\mathcal M_K}|f_N(\alpha)|^8d\alpha
      \ll K^{-c_0}\quad(c_0>0).
\]
Indeed their arcs have \(q\le N^{3/4}\),
\(|q\alpha-a|\le N^{-9/4}\). Outside them use (2.8).
Inside them use \(|f_N(a/q+\beta)|\ll
 N q^{-1/3+\epsilon}(1+N^3|\beta|)^{-1/3}\) from (2.3) and (2.5).
The \(q\)-tail and the \(\beta\)-tail from the complement of
\(\mathcal M_K\) each sum absolutely.

Fix any squarefree product \(Q\) of primes \(p>3,\ p\equiv2\bmod3\),
independent of \(N\) for now. On this ring cubing is a permutation and
the **actual raw** residue condition \(x\equiv r\bmod Q\) is exactly
\(x^3\equiv r^3\bmod Q\). Thus
\[
 f_{N,r;Q}(\alpha)
   =Q^{-1}\sum_{j\bmod Q}e_Q(-jr^3)f_N(\alpha+j/Q).
\]
There is no analogous step for a general modulus. Outside
\(\mathcal M_{QK}\), all these translates avoid \(\mathcal M_K\):
translating a reduced rational denominator \(q\le K\) by \(j/Q\) gives
denominator at most \(QK\). Minkowski and Hölder give for each fixed
ordered eight-residue tuple the same \(O(K^{-c_0}N^5)+o(N^5)\)
bound on its restricted circle integral outside \(\mathcal M_{QK}\).
This uses the unweighted complete-interval theorem, **not** any
published uniform sparse Weyl bound or an assumed AP version of Boklan.

For completeness, on any of the finitely many arcs centered at \(a/q\)
in \(\mathcal M_{QK}\), write \(\beta=\alpha-a/q\) and
\(v(\gamma)=\int_0^1 e(\gamma t^3)\,dt\). Group the restricted sum by
its periodic classes modulo \([q,Q]\): it equals
\[
 N v(N^3\beta)\,C(q,a;r,Q) + O_{Q,K}(1),\qquad
 C(q,a;r,Q)=[q,Q]^{-1}
  \sum_{\substack{z\bmod[q,Q]\\z\equiv r\bmod Q}}e_q(a z^3).
\]
The error is the elementary bounded-total-variation Riemann estimate
for each fixed progression. Integrating eight factors gives \(o(N^5)\)
error on these fixed arcs. The full singular series of their products
is absolutely convergent: expand the residue masks as above in
\(e_Q(jz^3)\), and each resulting ordinary Gauss sum has reduced
denominator between \(q/Q\) and \(Qq\), giving
\(C(q,a;r,Q)\ll_{Q,\epsilon} q^{-1/3+\epsilon}\).
The singular integral is \(J=\int_{\mathbb R}|v(u)|^8du>0\).
Let \(N\to\infty\) first, then \(K\to\infty\).

If \(F=\sum x_i^3-\sum y_i^3\), the resulting limit for any prescribed
residue tuple \(\mathbf r\bmod Q\), divided by \(N^5\), is
\[
 J\,\prod_p \sigma_p(\mathbf r),\qquad
 \sigma_p(\mathbf r)=\lim_{h\to\infty}
   p^{-7h}\#\{\mathbf x\bmod p^h:F(\mathbf x)=0\bmod p^h,\
       \mathbf x\equiv\mathbf r\bmod p \text{ if }p\mid Q\}.
\]
One way to verify the Euler normalization is to sum all additive
characters modulo a multiple \(m\) of \(Q\). Division by \(m^7\)
in the exact congruence count gives the sum of the reduced-frequency
terms over \(q\mid m\); the normalizations in the displayed
\(C(q,a;r,Q)\) are exactly their period averages. Apply the Chinese
remainder theorem, then let \(m\) run through factorials. Absolute
convergence proves the factorization. The unrestricted constant
\(J\prod_p \sigma_p\) is positive without a separate check at the bad
prime: \(\sum_s r_4(s)^2\gg N^5\) by Cauchy on the \(O(N^3)\)
possible actual scores, and the unrestricted limit just proved is
this constant.

At an inert \(p\mid Q\), the nonzero admissible vectors modulo \(p\)
are all smooth, and each has density \(p^{-7}\) by Hensel lifting.
The vector zero has density \(p^{-5}\sigma_p\): write
\(\mathbf x=p\mathbf w\), use the degree-three homogeneity and count
the two free extra digits of each of eight \(\mathbf w\) coordinates.
The total number of local score-equality vectors modulo \(p\) is
exactly \(p^7\), since the score map is a bijection in each slot.
The limiting distribution on the **actual original octets** is therefore
the product over \(p\mid Q\) of these local distributions divided by
\(\sigma_p=(1-p^{-7})/(1-p^{-5})\). This is a limit for each fixed \(Q\),
not a uniform-in-\(Q\) assertion.

## 2. Reading literal cubic types on the same positive counted octets

For each fixed scalar \(s\in\mathbb F_p\) the raw four-root roster has
exactly \(p^3\) ordered quartets. Fold its actual coefficient labels
\(P_X\) as in the [fixed-score transform](https://github.com/Su-long-ai/math/blob/d370007fba62fee2c904cd9a5700f7d3445b71e7/checkpoints/original-quartic-difference-discriminant-fourier-and-square-sieve.md#the-full-three-way-splitting-law-follows-from-the-actual-cubic-score-graph):
each label has at most \(24\) preimages. Thus the squared-fold total
over all scores is at most \(24p^4\). The centered type kernels in that
argument have norm \(O(p^2)\), so their actual total count deviates from the
nominal proportions by \(O(p^6)\) out of \(p^7\). The affine-leading-zero
branch can also be directly removed at cost \(O(p^6)\): impose
\(\sum x_i-\sum y_i=0\) and solve for one raw coordinate; the remaining
cubic score equation is not identically zero (on the eliminated
hyperplane take \(X=(1,1,0,0), Y=(0,0,0,2)\) at \(p>3\)).
Hence both the genuine irreducible degree-three type and the
linear-times-irreducible-quadratic type have limiting local probability
bounded below by an absolute positive constant at every sufficiently
large inert \(p\). The singular zero vector has no effect of larger size.

Take any \(k\) distinct sufficiently large inert primes (their abundance
is classical Dirichlet, or the elementary infinitude argument for
primes \(2\bmod 3\), since no growth rate is needed). A rationally
reducible actual cubic, including a degree drop, cannot have an
irreducible degree-three reduction at any such witness prime.
A rationally square discriminant cannot have the \((12)\) witness
at any. Thus failure of \(S_3\) has limiting upper probability
at most \(2(1-c_1)^k\). Here both the actual numerator and the
unrestricted denominator are the same original \(T_8\) ledger.
Take \(N\to\infty\) with the bank fixed, then \(k\to\infty\).
Properness follows separately with the same weights: each true
nontrivial zero signed subsum requires a second linearly independent
constraint on the eight cube residues modulo an inert \(p\); repeated
raw roots are also another independent linear equality in those cube
residues. Each has only \(O(p^6)\) vectors, with the all-zero vector
treated by its \(p^{-5}\) mass. Take \(N\to\infty\) then \(p\to\infty\).
Both exceptional sets have vanishing relative mass.

## 3. Quantitative version on the whole endpoint

In fact the exceptional fraction in the theorem is
\(O_\epsilon((\log N)^{-3/8+\epsilon})\). This refinement uses the
two-prime second moment, not a product law for a growing number of
primes. Put \(L=\log N,\ K=L^{100}\). Uniformly for one or two inert
primes in \([L^{3/8},2L^{3/8}]\), so \(Q\le4L^{3/4}\), and for any
complex residue mask \(|W|\le1\), the actual normalized octet mean
differs from its product local model by \(O_\epsilon(L^{-3/8+\epsilon})\).

The minor-arc bound for this statement should **not** be summed over
\(Q^8\) residue vectors. Instead read \(W\) in the eight cube residues
and extend it by zero off their exact modular score hyperplane. This
extension makes no change on any actual original word. The hyperplane
has \(Q^7\) vectors, so normalized Plancherel and Cauchy give Fourier
\(\ell^1\le Q^{7/2}\). Every Fourier term is an integral of eight
ordinary interval Weyl sums shifted by \(j_i/Q\) (with the appropriate
conjugacy for the minus slots). On the complement of
\(\mathcal M_{QK}\), all these shifts avoid \(\mathcal M_K\).
The restricted eighth integral is \(O_\epsilon(N^5(L^{-3+\epsilon}
+K^{-1/2}))\) by the explicit (2.5), (2.8) tail argument above.
Hölder on the eight sums and the Fourier \(\ell^1\) bound therefore
give the claimed error \(N^5 L^{-3/8+\epsilon}\) on the complement.

On the major arcs one *may* sum the per-residue Riemann errors over
all \(Q^8\) labels: the number of arcs, their scaled widths,
\([q,Q]\), and the total variation of the integrands are all bounded
by fixed powers of \(L\), so their total error is \(O(N^4 L^{O(1)})\).
For the tail of the truncated singular series, use the ordinary
Gauss bound with \(\epsilon'=1/96\) and \(q'\ge q/Q\). After summing
\(Q^8\) tuples the tail estimate is \(O(Q^{10}K^{-7/12})\).
For the singular-integral tail, the analogous estimate is
\(O(Q^{9}K^{-5/3})\), using the convergent full series bounded per
residue tuple by \(O(Q^{8/3})\) and \(\int_{|u|>QK}|v(u)|^8du
=O((QK)^{-5/3})\). These losses are negligible. The unrestricted
denominator follows with \(Q=1\) and a stronger \(O_\epsilon(L^{-3+\epsilon})\)
relative error.

Take a bank \(\Pi\) of all inert primes in that dyad;
\(|\Pi|\asymp L^{3/8}/\log L\) by the prime number theorem in
the fixed progression. Let \(u_p\) be the actual irreducible-cubic
indicator and \(\mu_p\) its exact limiting local expectation.
At distinct \(p,q\), the product model annihilates
\((u_p-\mu_p)(u_q-\mu_q)\), giving
\[
 \mathbb E_{\mathcal E_N}\left|\frac1{|\Pi|}
    \sum_{p\in\Pi}(u_p-\mu_p)\right|^2
 \ll |\Pi|^{-1}+O_\epsilon(L^{-3/8+\epsilon}).
\]
On a rationally reducible word \(u_p=0\) for every \(p\), while
\(\mu_p\gg1\). The same argument with the \((12)\) indicator pays
square discriminants. A single inert prime of this size pays the
two-linear-equation properness exceptions as above. This gives the
quantitative full-stock rate with no data-dependent prime choice.
 
## 4. Critical-height primitive stock

Take \(d=N+1\) and \(A_N=d[1,N]\cup\{1\}\). Common raw dilation
preserves the literal splitting fields (rescale \(Z\)) and the proper
physical cube equalities. The extra root at \(1\) affects
only \(o(N^5)\) original words: the positive physical expansion
and the triangle inequality in \(L^8\) bound the number with that root by
\[
 (\|f_N\|_8+1)^8-\|f_N\|_8^8=O(N^{35/8}).
\]
Here the norm of the dilated core is exactly \(\|f_N\|_8\) by the
integer covering map of the circle. The score differences inside the
core already generate \(d^3\mathbb Z\) because
\(\gcd(2^3-1,\ 3^3-1)=\gcd(7,26)=1\); reading the new actual
difference \(d^3-1\) makes the full lattice primitive.
Thus \(n=N+1\), \(M=dN\asymp n^2\), \(T_8\sim c n^5\) and the
proportion of rationally reducible proper words is \(O_\epsilon((\log n)^{-3/8+\epsilon})\) in
the full unmasked true stock. A density conclusion for reducibility
from fifth-scale mass alone is therefore false even at the intended
critical height; any valid excess-sensitive version needs an
additional quantitative mechanism.

## 5. Independent \(S_3\) edge fields at the full fifth-scale endpoint

There is also an endpoint analogue of the [original high-excess graph
statement](https://github.com/Su-long-ai/math/blob/d370007fba62fee2c904cd9a5700f7d3445b71e7/checkpoints/original-quartic-difference-discriminant-fourier-and-square-sieve.md#a-complete-graph-of-genuine-quartet-differences-can-have-independent-s_3-fields),
with fewer edges. Choose \(s\) with probability \(r(s)^2/T\), where
\(r(s)\) is the original ordered four-root representation count
on \([1,N]\). Sample \(v\) independent genuine quartets conditioned
on this exact integer \(s\). Given a fixed simple graph on those vertices
with \(m\le(3/10-\epsilon)\log_2\log N\), \(v=O(\log\log N)\), with
probability \(1-o(1)\) all the raw roots are distinct, all its edges
are proper, and the joint splitting-field Galois group is \(S_3^m\).
This is genuinely the true \(r(s)^2\)-weighted model, not the
\(r(s)^v\) model. No corresponding conclusion is reached for general
sparse input, or for edge counts comparable to \(\log N\).

### A true conditional approximation for the four-root roster

Take \(L=\log N\), \(K=L^{100}\), and \(Q\) a product of at most two
distinct inert primes near \(P=L^{3/10}\).
Let \(R_{s,Q}(\mathbf r)\) count actual ordered quartets at that exact
\(s\) and in raw residue \(\mathbf r\bmod Q\). A residue vector is called
good here if at every \(p\mid Q\) at least one of its four slots is a
\(p\)-unit. For good vectors there is a scalar \(B_s\), independent of
\(\mathbf r\), such that
\[
 \sum_s\sum_{\mathbf r\ {\rm good}}
 \left|R_{s,Q}(\mathbf r)-Q^{-3}B_s\,
  {\bf1}_{\sum r_i^3\equiv s\ (Q)}\right|^2
 \ll_\epsilon N^5 L^{-3+\epsilon}.
 \tag{*}
\]
To see the key no-loss Parseval step, use aligned arcs centered at
\(a/b+j/Q\), \((b,Q)=1\), \(b\le K\), \(j\bmod Q\), with common
width \(K/N^3\). These centers are distinct for reduced \(a/b\), and
the arcs are disjoint for large \(N\). On such an arc the bounded
period approximation of each restricted Weyl sum has coefficient
\[
 Q^{-1} b^{-1} S(b,a)\, e_Q(j r_i^3).
\]
The four-fold product and the Fourier coefficient at \(s\) sum
over \(j\) to \(Q^{-3}\mathbf1_{\sum r_i^3=s\ (Q)}\) times one scalar
\(B_s\), incorporating the common archimedean integral.
By Parseval and the same bounded-period errors as above, the
total squared error here, over all residue labels, is
\(O(N^3 L^{O(1)})\).

On any remaining arc of \(\mathcal M_{QK}\) whose center denominator
is divisible by \(p^2\) for some \(p\mid Q\), the fixed residue
complete average for a \(p\)-unit slot is exactly zero: translate
the summation variable by the top local digit; its phase is
a nonconstant linear character since \(3r_i^2\ne0\bmod p\).
For a good label this makes the product of the four sums
\(O(N^3L^{O(1)})\), again giving \(O(N^3L^{O(1)})\) squared error
after integration and the polylogarithmic label count.
Every other point outside the aligned arcs has all its shifts by
\(j/Q\) outside \(\mathcal M_K\). Indeed this is already known outside
\(\mathcal M_{QK}\); inside it, when the \(Q\)-part of the reduced
denominator is squarefree, the coprime denominator \(b\) is
unchanged under these shifts. If \(b\le K\) then the unaligned point
has displacement \(>K/N^3\), and if \(b>K\) none of its centers can
enter \(\mathcal M_K\). Different small-denominator centers are much
further apart than these polylogarithmic widths. On this last set use
the exact finite Fourier identity
\[
 \sum_{r\bmod Q}|f_{N,r;Q}(\alpha)|^2
      =Q^{-1}\sum_{j\bmod Q}|f_N(\alpha+j/Q)|^2
\]
and its fourth power (Jensen). It bounds the sum over all four-slot
label vectors of the relevant squared product integral by the ordinary
eighth-moment minor bound, \(O_\epsilon(N^5 L^{-3+\epsilon})\).
This proves (*) with no \(Q\) penalty in its squared label norm.

Let \(\nu_{s,Q}=R_{s,Q}/r(s)\) and \(U_{s,Q}\) be uniform on the
full set of \(Q^3\) raw residue vectors with prescribed cube score
\(s\bmod Q\). The good part of the model in (*) is a constant on
its allowed labels; subtracting the actual good-part mean loses at most
a factor two in its \(\ell^1\) error, regardless of the value of \(B_s\).
Cauchy over \(Q^4\) labels and then with the true \(r(s)^2/T\) measure
costs \(O_\epsilon(Q^2 L^{-3/2+\epsilon})\) in expected total variation.
Under \(U_{s,Q}\) the bad part costs \(O(P^{-3})\). Under the actual
weighted stock it costs \(O(P^{-4}+L^{-3/8+\epsilon})\): by the one-prime
count from §3 the event that the four source coordinates are zero
modulo \(p\) has probability \(O(p^{-4})\) in the local model (the
opposite four raw coordinates have only \(p^3\) admissible vectors,
with the all-zero eight-vector separately having mass \(p^{-5}\)).
It follows that
\[
 \mathbb E_{s\sim r(s)^2/T}\|\nu_{s,Q}-U_{s,Q}\|_{\rm TV}
  \ll_\epsilon L^{-3/10+\epsilon}.
\]
Taking \(v\) independent vertices at this same exact \(s\) multiplies
the error by at most \(v\), by the product total-variation estimate.
The model \(U_{s,Q}\) is exactly the product over the named primes
at this same true score.

### No need to avoid primes dividing a product of discriminants

For a nonempty subset \(J\) of the graph edges, write \(D_e\) for the
literal discriminant and use the centered quantity
\[
 Z_p={\bf1}_{\prod_{e\in J}(\frac{D_e}{p})=-1}-\tfrac12 .
\]
If \(\prod_{e\in J} D_e\) is a rational square or zero,
\(Z_p=-1/2\) at **every** bank prime. This avoids the false
claim that a fixed prime bank of polylogarithmic size must miss
many divisors of each polynomial-height product.

In the uniform local model at any fixed \(s\), the mean of
\(\prod_{e\in J}(\frac{D_e}{p})\) is \(O(1/p)\). Condition on
all but the endpoints of one actual edge: all other factors now
give independent bounded gauges on the two remaining vertices,
and the discriminant-sign kernel \(O(p^2)\) on the \(p^3\)-row
roster gives the normalized \(O(1/p)\) using coefficient-label
multiplicity at most 24. The singular-indicator bound in that same
kernel and a union bound give \(O(m/p)\) probability of any zero
sign. Thus the model's conditional mean of \(Z_p\) is \(O(m/p)\).
At distinct \(p,q\) their conditional model expectations multiply,
so the true cross moment is
\(O_\epsilon(m^2/P^2+vL^{-3/10+\epsilon})\).
The \(p=q\) terms cost \(O(1/|\Pi|)\).
Squaring the prime-bank mean thus bounds each square-or-zero
relation by \(O_\epsilon((1+v)L^{-3/10+\epsilon})\).
The union over \(2^m-1\) nonempty subsets remains \(o(1)\) for the
stated strict exponent (choose the auxiliary analytic \(\epsilon\)
smaller than the graph margin). The marginal results of §3 also
exclude non-\(S_3\) edge types and improper or overlapping
root pairs with probability \(o(1)\), by a union over \(O(v^2)\) pairs.
Independent discriminant classes then give linearly disjoint
normal \(S_3\) fields, by the sign/normal-subgroup argument in the
linked checkpoint.

The same statement holds on the critical primitive alphabet of §4:
full original pair law differs from the dilated core by \(o(1)\),
and conditional sampling of \(v\) vertices as a whole adds
at most \(O(v)\) times this error. More explicitly, the probability
of an external-root quartet at the \(r(s)^2\)-weighted score is
at most the probability, up to the same marginal factor, of a pair
containing that root; replacing all conditional vertex laws therefore
loses \(O(vN^{-5/8})\). Common dilation changes neither a field
nor a discriminant squareclass. The log-size graph supply by itself
does not identify a fixed-power excess.
