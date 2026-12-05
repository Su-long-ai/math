# Two literal reversed face numerators receive the reduced secant denominator

This is a local prime-power strengthening of the receiver in [original-moving-secant-reduced-denominator-receiver.md](original-moving-secant-reduced-denominator-receiver.md), distinct from the complete-word cycle-support bridge in [original-full-word-reversal-support-receiver.md](original-full-word-reversal-support-receiver.md).

Use depressed cubic f(z)=z^3+kz and Q(x,y)=x^2+xy+y^2+k. For a fixed private source chord (x,y) and true target (u,v), set
```
a=u-x, b=v-y, A=3x^2+k, B=3y^2+k,
N=(x-y)Q(u,v)-(u-v)Q(x,y),
D=a Q(v,y)-b Q(u,x),
R=D/(ab), q=den(R)>0.
phi=(f(u)-f(x)) N/D,
psi=(f(v)-f(y)) N/D.
```
Here psi is precisely the literal face word with both chord directions reversed, since reversal changes the signs of N and D simultaneously. Assume the live nonzero faces, a,b not zero and A B not zero. For any prime p outside the source-known support of AB, let e=v_p(a), g=v_p(b), m=min(e,g).

The exact formulas give
```
D=ab(b-a+3(y-x))+aB-bA,
v_p(N)>=m.
```
The latter follows by expanding the integer polynomial N at a=b=0 where it vanishes. If e differs from g then v_p(D)=m, including the case m=0: the smaller linear term in D has unit coefficient and both other terms have strictly larger valuation. If e=g>0 then v_p(D)>=e. Also v_p(f(u)-f(x))=e when e>0, since the remaining factor is A mod p, and analogously for b. When a is a unit only the trivial nonnegative score valuation is needed.

Consequently:

* If e differs from g, v_p(q)=max(e,g), while v_p(phi)>=e and v_p(psi)>=g.
* If e=g>0 and p divides q, v_p(q)=2e-v_p(D)>0 and both v_p(phi),v_p(psi) are at least v_p(q).
* If e=g=0 then p does not divide q.

Therefore, **with all exponents retained**, the part of q supported outside AB divides lcm(|num(phi)|,|num(psi)|), where num means the integer numerator after exact rational reduction. No denominator of either face word is needed; poles at those primes cannot cancel this conclusion. Equivalently it divides |num(phi psi)|: in the unequal case both valuations are nonnegative, and in the equal case their sum is at least twice v_p(q). The lcm statement is stronger for recovery from the two oriented numerators separately.

## Global consequence

Fix an original four-root source E, the original nonzero exact level, and one crossing face. Let B_E be any polynomial-height nonzero integer chosen using only E (or also known global parameters), including AB. If B_E has exceptional zero derivative factors, use the already paid fixed-root exception rather than defining its prime support.

On the nonray live locus, a source-dependent menu of K polynomial-height integers covering the prime supports of num(phi psi) outside B_E suffices to recover all target rows at cost L n^4 K (L=M^{o(1)}), using the uniform smooth-support lemma and the reduced-q decoder. Adding the ray costs L n^5. This does not require knowing the actual prime exponents, the raw crossing gaps, the exact face values, or the target-dependent recut level. In particular a hypothetical T>=n^{5+delta} forces the fresh radical of the **reduced numerator of this two-face product** to exceed n^{1+eta} for every eta<delta on all but an O(n^{-c}) fraction of the genuine eight-root positive mass. Here and throughout the constants depend on the fixed height and excess parameters, and the exact face and repeated-root exceptions use the existing improved bounds.

This is an exact receiver on one pair of reversed faces, not a global support menu supplier. It complements the complete-word reversal argument: it keeps prime powers and excludes pole cancellation in this specific two-face product, but does not purport to transfer the same inequality to a single full V ratio with unrelated faces.

## Next obstruction

The missing step is a global incidence/entropy bound producing small source-known menus for these actual reduced numerator supports, or an excess-sensitive estimate that can exploit the compulsory superlinear fresh radical. Neither local prime-power divisibility nor decoder injectivity is such an estimate. No unrestricted E8 closure is claimed.
