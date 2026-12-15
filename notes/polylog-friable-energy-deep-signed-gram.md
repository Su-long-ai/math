# Deep signed Gram identities for crossed and linked true words

2026-12-15 UTC · **Exact local identities and receivers. No global fourth-moment bound.**
Keep the actual integer words and forms in the
[square-level signed ledger](polylog-friable-energy-signed-cross-moduli.md).
Let \(q=p^\ell\) with odd \(p\), \(\ell\ge2\), and
\[
 R_\ell(F)=\frac{(p\mathbf1_{p^\ell\mid F}-1)
                           \mathbf1_{p^{\ell-1}\mid F}}{p-1}.
\]
All charts in this note are fixed by reductions modulo \(p\), so their
last digits are not selected from data. Arbitrary extra weights that
depend on the last digits do not inherit these cancellations.

## 1. Exact root-number differences at every depth

For two genuine crossed forms \(F_x(v,w)=avw+bv-cw-d\) and \(F_y\),
restrict to the unit base chart where both nonzero determinants
\(bc-ad\) are units. At a possible common root the coefficients of
\(w\) must be units, so one can solve for the same \(w\) from the
first form at all levels. Let \(N_k\) be the number of unit \(v\)
modulo \(p^k\) in this chart where the eliminant \(P(v)\) vanishes,
with the solved \(w\) also a unit.

The exact crossed Gram in the normalization of the preceding ledger is
\[
                        \frac{N_\ell-N_{\ell-1}}{p^{2\ell}}.       \tag{1}
\]
For the three linked forms and a fixed twist the corresponding
normalized value is
\[
                        \frac{N_\ell-N_{\ell-1}}{p^{3\ell}}.       \tag{2}
\]
Here \(N_k\) refers to the linked one-variable eliminant, with both
other variables solved by their valid unit Möbius maps. For (2) the
normalization is \(\varphi(q)^6/q^6\) times the mean of the three
Ramanujan factors; for (1) it is \(\varphi(q)^4/q^4\)
times the mean of the two. The full linked twist coefficient before
this factor is precisely the \(B_x\) of the preceding ledger.

To prove both, use \(r=2\) or \(3\) forms in \(r\) unit variables.
For any actual base common root modulo \(p^{\ell-1}\), every proper
subset \(S\) of forms specifies \(p^{r-|S|}\) lifts satisfying that
subset one more digit, provided its gradients are independent.
For \(r=2\) only the singleton ranks are needed. For the linked
\(r=3\) chart, each pair has rank two: each form has two nonzero
partial derivatives at a unit root since their product is its
nonzero determinant (up to an invertible change of coordinates);
the three forms use the three different pairs of input coordinates.
Now expand the product of the \(r\) factors \(p\mathbf1-1\).
The full term is \(p^r N_\ell\), and the sum of all proper terms
is \(-p^r N_{\ell-1}\). Divide by
\((p-1)^r\varphi(q)^r\) and multiply the respective normalizing
factor. This proves (1) and (2), including the exact signs.

For a quadratic eliminant with unit leading coefficient and a
retained repeated base root, put \(D=\operatorname{disc}(P)\).
Completing the square gives the following exact differences:
\[
\begin{array}{ll}
\ell=2j:&N_\ell-N_{\ell-1}=p^{j-1}(p-1)R_\ell(D),\\
\ell=2j+1:&N_\ell-N_{\ell-1}
   =p^j\mathbf1_{p^{2j}\mid D}\left(\dfrac{D/p^{2j}}p\right).
\end{array}                                                     \tag{3}
\]
The odd formula includes zero for \(v_p(D)>2j\). Indeed square
roots of \(D\) at level \(k\) number \(p^{\lfloor k/2\rfloor}\)
if \(p^k\mid D\). Otherwise the count is \(2p^{v_p(D)/2}\)
for even valuation with square unit part and zero for the
other cases. A transverse simple root gives zero increment.
If all coefficients of \(P\) share \(p^e\), factor it out:
for \(k>e\) the root count is \(p^e\) times the primitive count
at depth \(k-e\), on the same chart. This is a different
stratum from the unit-leading chart.

On the true linked identity twist at \(h=0\), the eliminant
on the nondegenerate chart is a unit times \((v-1)^2\) and has
no other valid base root. Therefore the positive original-word
mean is exactly \((p-1)/p^{5j+1}\) at \(\ell=2j\), and is
exactly zero at \(\ell=2j+1\). The two parities are not
interchangeable as positive tests of the zero-shift words.

## 2. Deep normal integration on two regular twist surfaces

Restrict to a common base chart where the two discriminants
\(f=D_x,g=D_y\) are smooth and have their valid repeated roots.
One unit partial derivative of \(f\) gives an integral
local coordinate \(s=f\); write the other two coordinates as
\(t=(t_1,t_2)\). The inverse is measure-preserving on the fixed
base residue disk by ordinary Hensel lifting. Put
\(h(t)=g|_{s=0}\), \(c(t)=\partial g/\partial s\bmod p\).
On the support of the first response, Taylor gives
\(g(s,t)\equiv h(t)+c(t)s\bmod p^\ell\).

For the even response the exact one-dimensional averaging of
the two normalized \(R_\ell\)'s, on the full \(s\) measure, yields
\[
     \frac{p^{1-\ell}}{p-1}\,
        \mathbf1_{c\ne0} R_\ell(h).
\]
For the odd response write
\(L_\ell(s)=\mathbf1_{p^{\ell-1}\mid s}(s/p^{\ell-1}\mid p)\).
The average of \(L_\ell(s)L_\ell(g)\) gives instead
\[
     \frac{p-1}{p^\ell}\,
        \mathbf1_{c\ne0}(c\mid p) R_\ell(h).
\]
Inside the \(s=0\bmod p\) disk both constants gain a factor
\(p\). Indeed averaging the last digit uses respectively
\(\mathbb E_r \rho(r)\rho(b+cr)=\rho(b)/(p-1)\) for
\(\rho(r)=(p\mathbf1_{r=0}-1)/(p-1)\), or
\(\sum_r(r\mid p)(b+cr\mid p)=(c\mid p)(p\mathbf1_{b=0}-1)\).
Both expressions are zero if \(c=0\). With the raw amplitudes
in (3) restored, the two constants agree, except for the
genuine \((c\mid p)\) in the odd case.

If a tangent partial derivative of \(h\) has minimum valuation
\(d<\lfloor\ell/2\rfloor\), choose one attaining the minimum,
with fixed tie-breaking. On each disk modulo \(p^{d+1}\)
in this coordinate all derivative choices remain stable and
integral Taylor expansion gives
\[
 h(t_0+p^{d+1}u)=h(t_0)+p^{2d+1}(a u+pH(u)),\qquad p\nmid a.
\]
Here \(H\) is integral Lipschitz; \(u\mapsto au+pH(u)\) is
bijective at every finite depth by digit lifting. The resulting
values are uniform on their coset modulo \(p^{2d+1}\); the
centered \(R_\ell\) averages **exactly zero** on that coset
because \(\ell>2d+1\). Thus any surviving region must have
all tangent derivatives divisible by \(p^{\lfloor\ell/2\rfloor}\).
Equivalently all minors of \(\nabla f,\nabla g\) have that
divisibility on the actual supported twist. This is a deeper
condition than base tangency, and uses cancellation before
taking absolute values.

On a fixed tangent disk with a nonsingular Hessian critical
point \(t_*\), the integral Morse lemma over odd \(\mathbb Z_p\)
(or successive unit square completion) writes \(h\) as its
critical value plus two unit quadratic terms. Complete Gauss
sums give the exact tangent factor \(q^{-1}R_\ell(h(t_*))\)
on full normalized \(t_1,t_2\) measure, with the additional
sign \((-ab\mid p)\) at odd depth for quadratic coefficients
\(a,b\). Inside the fixed disk multiply by \(p^2\).
The stationary residue must be the disk in question, and
the integral nonsingular Hessian assumption is essential.

## 3. Universal origin at real shift zero: full-depth projectivity

For the actual linked triangle at the origin twist and real
\(h=0\), the normal is an invertible unit multiple of
\((-s,-t,u)\) in logarithmic twist coordinates, where
\(s=a+b,t=a-c,u=a-d\). On zero-shift words this is a linear
projective isomorphism. Take two words with nonzero unit
gates as in the preceding ledger. Use a unit scaling of the
second word in \(\mathbb Z_p\) to make one physical root agree
exactly with the first. This harmlessly scales the discriminant
by a unit square (its defining quadratic has degree three
coefficients in the roots). Let \(e\) be the largest depth
at which the rescaled physical words agree.

If \(e=0\), their normals are distinct projectively modulo \(p\),
and normal integration gives zero. If \(1\le e<\infty\),
write \(D_y-D_x=p^e G\) as integral twist functions. On
\(D_x=0\) the critical value at the origin is zero, and
the differential of \(G\) in some tangent direction at
the origin is a unit. To see this, subtract the normal
form on the two words: the variation in its unit scalar
is normal, and the first nonzero normalized word difference
is not a scalar of the original word because its pivot
coordinate is zero. The linear normal isomorphism therefore
gives a nonzero tangent component. This unit partial remains
unit across the origin disk. So there the \(h=p^e G\) values
are uniform on \(p^{e+1}\mathbb Z_p\), giving cancellation
unless \(e\ge\ell-1\).

Conversely if \(e\ge\ell-1\), including proportional words,
\(h\) is zero modulo \(p^\ell\) throughout the disk and
the normalized normal derivative coefficient is \(c=1\bmod p\).
Restoring the preceding ledger's linked Gram normalization gives
the exact origin contribution at both parities:
\[
    \Gamma_{\ell,\mathrm{origin}}(x,y)
      =\frac{p-1}{p^{3\ell+3}}\,
        \mathbf1_{\ x\sim y\;(\mathrm{mod}\ p^{\ell-1})}.
                                                                    \tag{4}
\]
This compares the **same physical words**, not separately lifted roots.
For a zero-shift word at even depth the ratio of (4) to the
square of its positive mean is \(p^{2\ell-1}/(p-1)\), the number
of generic projective cells at depth \(\ell-1\) up to a constant.
A uniform occupancy bound alone is consequently not a saving.
Away from the origin an analogous full-depth criterion for nearby
projective words requires the mixed Jacobian of the two tangent
twist coordinates against the two projective word coordinates
to be a unit. This holds at the origin by the linear normal map,
but is not assumed on all other components.

For a regular nonorigin compatible positive lift at even depth,
the discriminants now vanish modulo \(p^\ell\) and the gradient
minors modulo \(p^{\ell/2}\). On the unit charts from the existing
integer eliminant, inserting the squared minors therefore forces
divisibility of that eliminant by the full \(p^\ell\); a negative
last-digit witness gives \(p^{\ell-1}\). This is only a gate.
A nonzero fixed integer eliminant still has at most logarithmically
many such primes, and divisor averaging over a prime bank pays
its cardinality, not the full prime-power normalization. Nor
does this complete the angle-dependent weak Mellin coefficients.
