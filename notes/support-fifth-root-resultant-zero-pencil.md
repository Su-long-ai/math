# Fifth-root pricing on a resultant-zero resonant pencil

**Original cubic eighth moment OPEN.** This is an arithmetic receiver on the actual eight roots, not a supplier of the extra equality. The [public D8 resultant discussion](https://github.com/CGandGameEngineLearner/goldbach-proofs/discussions/7400) and [its release proof](https://github.com/Flatseafly/CubicMomentResearch/blob/f318a425e69944d691bdf23b08a985293f305c02/CMR_Community_Release_20261202/02_DK_Fiber.md) give a small fibre after the *numeric* resultant is known. The existing [ordinary/square curve receiver](ordinary-square-curve-cuts-at-fixed-cubic-level.md) §2 already handles an arbitrary fixed-degree curve in (h,K) supplied before reading the partner's roots. We do not claim either of these results as new.

The additional case below is a genuine failure of the standard §3 fifth-anchor test, not merely the same four-anchor receiver. Both a slope and an offset may now depend arbitrarily on the fifth physical root.

## 1. Actual affine forecast with all five anchors already exposed

Let P(X)=aX³+bX²+cX+e be a fixed integral cubic, a≠0. The four role sets consist of at most n actual integers of polynomial height in M. Fix the complete first block E, hence the actual required score C of the partner. Expose one actual positive target head x and let the three unread target roots be w,y,z so that the positive roots are x,w and the negatives y,z. Retain K≠0, where

    h = x+w−y−z,
    R = (w−y)(w−z),
    K = R(x−y)(x−z),
    C = P(x)+P(w)−P(y)−P(z),
    D_x(h) = P(x)−P(x−h)−C.

Supply at most J pairs (λ,μ) after reading (E,x). The total number of actual octuples obeying at least one of

    K = λ D_x(h) + μ R                                           (1)

is O_{P,ε}(M^ε J n⁵), uniformly over any further physical masks or weights in [0,1]. There is no minimum density, nonzero C, preference among the eight sign-compatible slots, or bound on the degree of the rule selecting (λ,μ) as a function of the five roots. A negative exposed head is handled by reversing the two signs of the target block.

In particular μ=0 gives an arbitrary five-anchor forecast of the exact reduced ratio K/D_x(h), when its denominator is nonzero. The curve F(h,K)=K−λD_x(h) has F(h,0)=−λD_x(h); its boundary resultant in §3 of the older note vanishes identically for nonzero λ. The offset term in (1) uses the genuine product of the two adjacent negative-crossing differences at the other positive head, not a separately named label.

### Proof

Put B=b/(3a) and X=x+B, Y=y+B, Z=z+B. Since y+z−w=x−h,

    D_x(h) = −(3a(y+z)+2b)(w−y)(w−z) = −3a(Y+Z)R.              (2)

For example (2) follows by comparing the two pairs (w,y+z−w) and (y,z) which have the same ordinary sum. All quantities are read on the original four target roots. Because K≠0 also R≠0. Set k=3aλ. Divide (1) by R and complete the product; the exact equality is

    (X−Y)(X−Z)+k(Y+Z)=μ
    ⟺ (Y+k−X)(Z+k−X)=μ+k(k−2X).                               (3)

Even arbitrarily supplied real λ,μ cause no height issue: for each fixed (E,x), the accepted actual records give a consistent affine linear system over the rationals in the two coefficient unknowns. If nonempty, choose any rational solution from a maximal independent subsystem by minors, setting free variables to zero in rational coordinates. All heights of these coefficients are M^{O_P(1)}; that solution preserves every actual record selected by the original pair. This rationalization is for a counting upper, not a new prediction.

After clearing the fixed pair's polynomial-height denominators in (3), a nonzero right side is a polynomial-height nonzero integer. Its signed divisor pairs give O_{P,ε}(M^ε) genuine pairs (y,z), uniformly even when the two shifted factors might have either sign. The score then gives at most three w.

If the right side of (3) is zero, one of y,z is fixed by its vanishing affine factor. The exact score becomes a fixed opposite-sign cubic difference between the remaining two roots. At a nonzero difference their nonzero gap divides it and its fixing leaves a genuine quadratic, so this has O_{P,ε}(M^ε) solutions. At zero difference the remaining two roots are still distinct by K≠0. After dividing by their nonzero gap, the remaining definite quadratic form has fixed coefficients and a fixed level. In fact after completing its centre it is a fixed positive definite form plus a constant, so there are O_P(1) possibilities. In particular the zero-product case does not need the original roots to be positive.

Thus every five-anchor forecast costs divisor-many physical completions. Sum over at most n⁵ actual five-prefixes and the J individual predictions, keeping the original weights by monotonicity. This does not enumerate either resultant or any prime names.

## 2. Genuine two-head identity and the unit ledger

When Y+Z≠0, the two positive heads x and w can both use (2), each with the other head's own adjacent product. Set W=w+B. The exact two normalized quotient values can be written

    X − 3a K/D_x(h) = (X²+YZ)/(Y+Z),
    W − 3a K/D_w(h) = (W²+YZ)/(Y+Z).

These formulas use the very same K and the same partner row. Thus the values at two distinct X²,W² read the unlabelled negative pair: intersect the affine graph whose slope is 1/(Y+Z) and intercept is YZ/(Y+Z), then take roots of its monic quadratic. In particular the two simultaneous forecasts obtained by substituting the *same genuinely read source negative pair* cannot both hold exactly on an eight-distinct octuple. This identity makes no assertion that such forecasts are supplied by the original law.

The two-head assertion holds over F_p as well, provided p∤3a, both negative sums and X²−W² are units, and both relative ratios are evaluated after legitimate division by the corresponding actual adjacent products. In the shallow unreduced K=λD_x congruence, if p divides that product the test is automatic and cannot be cancelled. If the real original bank has global raw injection modulo p and its signed roots are distinct, the two true forecasts would force a raw alias and hence cannot both occur. No new injectivity is imposed after selection. Conversely one test modulo p only fixes a modular pair equation and is not the exact fifth-scale count. Requiring (1) at different primes with an old fixed rational forecast could reduce the polynomial-height integer to which a divisor test applies from the quartic K to the quadratic expression in (3); no positive support or free bank is supplied here.

## 3. One unread slope, with arbitrary polynomial offset except the fixed-sum branch

Still after only (E,x), one can allow specifically k(h)=h in (3), and provide an arbitrary rational polynomial μ(h) of fixed degree. This is not a free arbitrary slope function. For h=x+w−y−z, the identity

    (X−Y)(X−Z) = R + h(2X−h−Y−Z)

follows by expanding the two products. Hence the genuine forecast K=hD_x(h)/(3a)+μ(h)R is exactly

    R = A(h) := μ(h)−h(2X−h).                                  (4)

On a nonzero C this costs O(M^ε Jn⁵), apart from the specific fixed-sum case A proportional to D_x. Here is the full exceptional ledger, so the result applies to arbitrary polynomial-height or real fitted coefficients.

For fixed E, any x for which D_x is reducible over Q belongs to a divisor-size exceptional list, independently of the forecasts. Indeed, its cubic leading coefficient is the fixed a, so a rational root h₀ has denominator dividing |a|. For one of these bounded denominators, h₀≠0 because C≠0 and P(x)−P(x−h₀)=C. On the corresponding fixed integer scaling this is a nonzero chord score, with divisor-many rational/integer pairs. There are divisor-many actual x. Pay these heads by first freely choosing one further real root and completing a fixed score difference in the other two. This is at most O(M^ε n) per E, uniform in the forecasts, exactly as required.

For every other head, rationalize the one proposed polynomial μ against its actual integer evaluations by bounded minors (using fixed degree), and treat A=0 as empty. If the original forecast A was not proportional to D_x, choose the rational solution outside that same rational linear subspace; a bounded basis and a single bounded shift suffice. A nonzero constant A fixes the product of the two true adjacent gaps. It gives only divisor-many signed ordered gaps, and after fixing their actual offsets the remaining one translation has a genuine cubic equation with nonzero leading coefficient. Otherwise if A and D_x are coprime, clear denominators and use (2) in its integer form to note R|D_x(h) and R|B₀A(h) for a fixed integer clearing factor B₀. The nonzero resultant gives a polynomial-height integer divisible by the actual R, equivalently there are divisor-many possible R. Each such R completes the physical triple by the same adjacent-gap argument. This does not need to count h.

If A has D_x as a factor, write A=D_x^i Q with i≥1 and Q coprime to D_x. A true record has D_x(h)≠0 since R≠0. Divide (2) literally:

    1 = −(3a(y+z)+2b) D_x(h)^(i−1) Q(h).

With a fixed integer clearing factor for Q, the nonzero integer 3a(y+z)+2b must divide that factor. If D_x^(i−1)Q is nonconstant, each divisor gives a fixed bounded-degree equation for h, hence bounded h and then subpower R and completions. If it is constant, this is exactly A proportional to D_x, leaving the genuine fixed negative pair sum. No uniform subpower fifth-anchor completion for that last branch is claimed here.

## 4. Explicit remaining frontier

This deals with the formerly resonant constant ratio and its one adjacent-product offset, and the single unread slope in §3. For a varying polynomial ratio K=Λ(h)D_x(h), formula (3) now has coefficients depending on the unread ordinary defect h. The divisor argument above does not pay it: enumerating a new value per target would undo the saving. More generally a fixed fibre, an exact forecast receiver, or one conditional box cannot imply that a positive fraction of hypothetical excess on the original diffuse stock hits a short menu. The #7400 decoder and the present supplement leave that global positive-supply issue unchanged.

## 5. The omitted fixed-sum branch already has power-many actual D8 lifts

This example rules out upgrading the fixed-five-prefix result to an arbitrary squareclass of K/D_x, and shows why the exception A∝D_x in §3 is genuine. It is not a lower bound at the full eighth-moment scale and involves no common superlinear prime or diffuse box.

Use P(u)=3u³+1 (or first use u³ and apply the fixed affine score change at the end). Let m tend to infinity, let x=36m³, and use first block

    E=(72m³,180m³;126m³,162m³).

Its pure cubic score is −x³. At the fixed actual fifth head x, for each integer 1≤v≤m put

    F_v=(x,6m v²; x−v³,x+v³).

All four roots of F_v are positive and its pure cubic score is also −x³, as (x−v³)³+(x+v³)³=2x³+6xv⁶ and (6m v²)³=6xv⁶. Its three unread roots are mutually private across different v as well: they respectively occupy disjoint ranges at most 6m³, in [35m³,36m³), and in (36m³,37m³]. They also avoid all five fixed roots. The exact negative pair sum is 2x and (2) reads R=−D_x(h)/(6ax). On these rows for P(u)=3u³+1,

    K/D_x(h)=v⁶/(648m³),

so the exact quotient class in Q*/Q*² is the same for all completions. There are distinct exact quotient values; §1's theorem is not contradicted.

For D8, orient the eight roots as (72m³,180m³,x−v³,x+v³) versus (126m³,162m³,x,6m v²). The total ordinary sums differ by 6m v². Normalizing by m³ and setting u=v/m gives the polynomial lists (72,180,36−u³,36+u³) and (126,162,36,6u²). At u=2 the two cross-side pair-sum sets of powers 1,2,3 are each disjoint, as checked exactly in the regression. Thus every pair comparison is a nonzero polynomial of degree at most 9, excluding only O(1) values of v; the test value u=2 itself need not be in the allowed interval. The choice P=3u³+1 removes F5 identically modulo 3. All other true D8 conditions already hold or are covered by these checks.

Take M=200m³ and pad the common actual A to n=floor(sqrt M). It contains only 5+3m planted roots before padding. This yields Ω(n^{2/3}) all-admissible completions on **one** actual five-root prefix at critical height, and has no implication that a positive fraction of genuine diffuse excess admits such a fixed-sum forecast.

The [exact regression](../experiments/check_support_fifth_root_resultant_zero_pencil.py) exercises signed roots, several fixed cubics, genuine zero factors and a fully real eight-distinct comparison.
