# Joint weak prime-bank profiles at rough centers

18 December 2026 UTC. **A signed sector reduction, not a proof of
S01.** Follow the [true prime-bank input result](polylog-friable-energy-prime-bank-modes.md)
and the [locally nondegenerate remainder](polylog-friable-energy-local-input-masks.md).
There is a simultaneous restriction on four input characters and on
three different output characters, not just three bounds obtained
after forgetting their intersections.

## 1. All three pair channels of the same signed quartic

Use the complete, actual balanced product block \(A D\), where
each real factor stock has size at most \(T^{1/6+o(1)}\). Enlarge
a truncated original block only in the positive whole-circle
energy, not pointwise at centers. Write the four **signed**
multiplicative frequency indices of the rough quartic
\(\lambda_1,\lambda_2,\lambda_3,\lambda_4\), so
\(\prod_i\lambda_i=1\). A conjugated physical slot has its
character inverted before this notation is used. Apart from
inversion there are three pair outputs
\(\eta_j=\lambda_1\lambda_j\), \(j=2,3,4\). The preceding
input and local-comparison masks already require all three
\(\eta_j\) to be primitive on the rough part \(m\): the main
output primitive condition gives one, and a local same-order
or swapped match is exactly the other two local principal-output
events. The masks may be reassociated to designate **any one**
of the three as the output projection.

Let \(\mathcal I_m\) be the top-prime strong list at
\(a_{\rm out}\). After the paid exceptional moduli, write its
size as \(\ell\le T^{4a_{\rm out}\nu+\epsilon+o(1)}\) for
\(Q=T^{\nu+o(1)}\); \(\nu\) is just above \(7/12\) and
\(\epsilon>0\) is arbitrarily small. Use the actual decomposition
\(q=wm\), holding the original core coordinates. For a signed
pair channel \(\lambda_i\lambda_j\), Fourier expansion of its list
indicator on the multiplicative character group writes it as
a weighted sum of simultaneous unit translations of those two
signed slots. Its normalized Fourier \(\ell^1\) norm is at most
\(\sqrt{\ell}\), by Parseval and Cauchy–Schwarz. The complement
has norm at most \(1+\sqrt{\ell}\). This is not a claim that
three output projections factor the quartic. The shifts on
physical conjugated slots can equivalently be interpreted in
the inverse orientation; in either notation they are still
unit shifts. A local principal test has an averaging expansion
of total mass one, so the other local primitive tests cost
at most \(T^{o(1)}\) when expanded by shifts. The global parity
test, if held, is the two-point shift test at simultaneous
negation in the full unit group. It costs one and can change
the actual core coordinate used on a paired slot.

## 2. Shift-uniform true ratio estimate after input primitivization

Here is the reason one output list can still be paid after the
other lists have translated individual slots. For \(e\mid m\)
let \(b_e\bmod m\) be zero at \(p\mid e\) and one at the other
rough primes. Hold the additive core coordinate fixed; then
\[
     P_eK(a)=\frac{\mu(e)}{\varphi(e)}K(ab_e),\qquad
     K^\sharp(a)=\sum_{e\mid m}\frac{K(ab_e)}{\varphi(e)}.
\]
Here \(K(ab_e)\) means the genuine additive sum with its rough
numerator changed, still using the actual core phase. The first
identity is just the additive unit average of a root unit; in
the second the Möbius sign from \(\prod_{p\mid m}(1-P_p)\)
cancels it. The identities still hold after any unit shift of
that slot.

Take any two such shifted (possibly conjugated) slots. For a
primitive output \(\eta\bmod m\), its rough Fourier coefficient
has the factor \(\tau(\bar\eta)/\varphi(m)\) times a genuine
sum over \(u,u'\in A,\ v,v'\in D\) with
\[
       \eta(s b_e uv+t b_f u'v'),
\]
where \(s,t\) are units, the signs being absorbed into them;
then sum with the \(1/(\varphi(e)\varphi(f))\) input coefficients.
The actual complex core phases can be separated by splitting
\(u,v,u',v'\) into their genuine residues mod \(w\), a
\(w^4=T^{o(1)}\) cost allowed only against the fixed power
below. Inside each subbox absorb the unit factor \(\eta(uv)\)
into genuine ratio weights at \(r=u'/u,\ l=v'/v\).
The two weights' squared norms are bounded by the original
multiplicative congruence energies \(E_m^\times(A),E_m^\times(D)\),
since their entrywise moduli do not exceed the original true
ratio counts.

At a rough prime \(p\), the kernel \(\eta_p(s b_e+t b_f r l)\)
has the following multiplicative convolution norms (counting
measure on the group, inverting one variable):
* if neither endpoint is averaged, its Mellin eigenvalues
  are Jacobi sums of modulus at most \(\sqrt p\);
* if exactly one is averaged, use \(p-1\), including the actual
  constant-kernel case;
* if both are averaged, the primitive output is zero.

For the disjoint \(e,f\) that remain, the tensor norm is at most
\(\sqrt m\,\sqrt{ef}\). Its sum against the input average
coefficients is \(\sqrt m\,T^{o(1)}\) by
\(\prod_{p\mid m}(1+2\sqrt p/(p-1))=T^{o(1)}\).
Finally \(|\tau(\bar\eta)|=\sqrt m\) and \(m/\varphi(m)=O(1)\).
Thus the actual paired output coefficient, with arbitrary
independent character-mask shifts, is bounded by
\[
                 T^{o(1)}
                 \sqrt{E_m^\times(A)E_m^\times(D)}.        \tag{1}
\]
No assertion that the shifted coefficient equals the original
unshifted one has been used.

## 3. Pay the signed union, including triple intersections

For any nonempty subset of strong-output events, designate one
of those outputs as the list projection and use (1) on its two
physical pairs. The two possibly remaining list restrictions cost
at most \(\ell\) together by §1. All other local restrictions
can remain as shifts; the designated projection still insists
on full rough conductor. Thus even a triple intersection costs
at most \(T^{o(1)}\ell^2 E_m^\times(A)E_m^\times(D)\) per
center, uniformly in the actual core phases. The rest follows
from the [genuine product-energy ledger](polylog-friable-energy-proper-output-deletion.md#3-a-true-factor-estimate-for-a-small-list-of-output-characters)
with \(m\asymp Q/w\): the true product equalities give
\(O(T^{2/3+o(1)}Q/w)\), the mixed aliases \(O(T^{1+o(1)})\),
and the double alias \(O(T^{4/3+o(1)}(Q/w)^{-1/3})\).
Sum the subpower core menu only against these strict
power margins. With the original center weight \(B/T\ll 1/Q\),
the pre-list exponents at the limiting box are \(2/3,5/12,5/9\).
The list-square exponent is \(8a_{\rm out}\nu+O(\epsilon)\),
so a fixed \(a_{\rm out}<1/56\) leaves strict margin below
\(3/4\), and below the comparison exponent \(\beta\) close
enough to \(3/4\). Inclusion-exclusion now removes any strong
pair output, even with all its intersections and signs.

To insist **also** on all four weak inputs, perform the strong
input replacement after this removal. Its integrated \(L^4\)
norm bound is the preceding note's (4). With \(a_{\rm in}=1/16\)
its limiting fourth-power exponent is \(11/24\). In the
telescoping quartic difference, the other three integrated
norms are each \(O(E^{1/4})\) by the preceding real-center
bounds; a trivial pointwise norm would not suffice. The three
weak-output masks cost at most \((1+\sqrt\ell)^3\) in
\(\ell^1\); the local masks add only \(T^{o(1)}\).
The relative input margin is \(7/96\) at the limit, while
the three output mask losses are \(<1/16\) when
\(a_{\rm out}<1/56\). Both survive the fixed box and Markov
slack. More generally the limiting tradeoff from this
calculation is \(a_{\rm in}+3a_{\rm out}<1/8\), together
with the separate output-list constraint.

The remaining signed correlation has small prime-bank means
for all four signed inputs and all three pair outputs,
simultaneously, on the unchanged genuine ordinary moduli.
This establishes no cancellation for the remaining weak
profiles themselves. In particular it does not give the
unrestricted fourth-energy upper bound.
